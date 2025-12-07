from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File
from fastapi.security import OAuth2PasswordRequestForm
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timedelta
import os
import stripe
import logging

from app.models import (
    User, UserCreate, UserLogin, Token, UserInDB,
    RaceData, HorseData, AnalysisRequest, AnalysisResult, HorseAnalysis,
    ChapterScore, SubscriptionTier, AnalysisSystem, SubscriptionCheckout, SubscriptionInfo
)
from app.auth import (
    verify_password, get_password_hash, create_access_token, 
    decode_token, oauth2_scheme, require_subscription
)
from app.chapter_scoring import ChapterScoringSystem
from app.prs_scoring import PRSSystem
from app.custom_scoring import CustomScoringSystem
from app.data_scraper import scraper
from app.live_data_fetcher import live_fetcher
from app.multi_source_fetcher import multi_source_fetcher
from app.trial_manager import trial_manager

logger = logging.getLogger(__name__)

# Initialize Stripe
stripe.api_key = os.getenv("STRIPE_SECRET_KEY", "")

router = APIRouter()

# Pricing configuration
PRICING_CONFIG = {
    SubscriptionTier.FREE: {
        "price": 0,
        "features": ["2 analyses per day", "CFS analysis system", "24h data delay"],
        "limits": {"daily_analyses": 2, "historical_days": 7}
    },
    SubscriptionTier.BASIC: {
        "price": 29,
        "stripe_price_id": os.getenv("STRIPE_BASIC_PRICE_ID", ""),
        "features": ["Unlimited analyses", "Real-time data", "CFS system", "Market analysis"],
        "limits": {"daily_analyses": 50, "historical_days": 30}
    },
    SubscriptionTier.PRO: {
        "price": 99,
        "stripe_price_id": os.getenv("STRIPE_PRO_PRICE_ID", ""),
        "features": ["All Basic features", "PRS system access", "Hybrid analysis", "API access", "Historical data"],
        "limits": {"daily_analyses": 500, "historical_days": 365}
    },
    SubscriptionTier.ENTERPRISE: {
        "price": 299,
        "stripe_price_id": os.getenv("STRIPE_ENTERPRISE_PRICE_ID", ""),
        "features": ["All Pro features", "Custom models", "Dedicated support", "White label option"],
        "limits": {"daily_analyses": 5000, "historical_days": 3650}
    }
}

# Database dependency
async def get_db():
    from app.database import db
    return db

async def get_current_user(token: str = Depends(oauth2_scheme), db: AsyncIOMotorDatabase = Depends(get_db)) -> User:
    """Get current user from token"""
    try:
        payload = decode_token(token)
        email = payload.get("sub")
        if not email:
            raise HTTPException(status_code=401, detail="Invalid token")
        
        user_doc = await db.users.find_one({"email": email}, {"_id": 0})
        if not user_doc:
            raise HTTPException(status_code=401, detail="User not found")
        
        return User(**user_doc)
    except Exception as e:
        logger.error(f"Auth error: {e}")
        raise HTTPException(status_code=401, detail="Could not validate credentials")

# ============ AUTH ROUTES ============

@router.post("/auth/register", response_model=Token)
async def register(user_data: UserCreate, db: AsyncIOMotorDatabase = Depends(get_db)):
    """Register a new user"""
    # Check if user exists
    existing = await db.users.find_one({"email": user_data.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    user_id = str(uuid.uuid4())
    hashed_password = get_password_hash(user_data.password)
    
    user_dict = {
        "id": user_id,
        "email": user_data.email,
        "full_name": user_data.full_name,
        "hashed_password": hashed_password,
        "is_active": True,
        "subscription_tier": SubscriptionTier.FREE,
        "subscription_status": "active",
        "subscription_expires": None,
        "stripe_customer_id": None,
        "preferred_system": AnalysisSystem.CFS,
        "created_at": datetime.now().isoformat()
    }
    
    await db.users.insert_one(user_dict)
    
    # Create token
    access_token = create_access_token(data={"sub": user_data.email})
    
    # Remove password from response
    del user_dict["hashed_password"]
    user = User(**user_dict)
    
    return Token(access_token=access_token, user=user)

@router.post("/auth/login", response_model=Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends(), db: AsyncIOMotorDatabase = Depends(get_db)):
    """Login user"""
    user_doc = await db.users.find_one({"email": form_data.username})
    if not user_doc:
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    
    if not verify_password(form_data.password, user_doc["hashed_password"]):
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    
    access_token = create_access_token(data={"sub": user_doc["email"]})
    
    del user_doc["hashed_password"]
    del user_doc["_id"]
    user = User(**user_doc)
    
    return Token(access_token=access_token, user=user)

@router.get("/auth/me", response_model=User)
async def get_me(current_user: User = Depends(get_current_user)):
    """Get current user profile"""
    return current_user

# ============ ANALYSIS ROUTES ============

@router.post("/analysis/run", response_model=AnalysisResult)
async def run_analysis(
    request: AnalysisRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Run racing analysis using CFS (Comprehensive Form System)"""
    start_time = datetime.now()
    
    # Check subscription limits
    if current_user.subscription_tier == SubscriptionTier.FREE:
        # Check daily limit
        today_start = datetime.now().replace(hour=0, minute=0, second=0, microsecond=0)
        count = await db.analyses.count_documents({
            "user_id": current_user.id,
            "created_at": {"$gte": today_start.isoformat()}
        })
        
        if count >= 2:
            raise HTTPException(
                status_code=403,
                detail="Daily analysis limit reached. Upgrade to continue."
            )
    
    # Initialize scoring system based on request
    if request.system == AnalysisSystem.PRS:
        scorer = PRSSystem()
        system_name = "PRS"
    elif request.system == AnalysisSystem.HYBRID:
        # Hybrid mode - use both systems and average
        chapter_scorer = ChapterScoringSystem()
        prs_scorer = PRSSystem()
        system_name = "Hybrid"
    else:
        scorer = ChapterScoringSystem()
        system_name = "CFS"
    
    # Analyze each horse
    results = []
    for horse in request.race_data.horses:
        if request.system == AnalysisSystem.HYBRID:
            # Run both systems and combine
            chapter_scores = chapter_scorer.analyze_horse(horse, request.race_data, request.race_data.horses)
            prs_scores = prs_scorer.analyze_horse(horse, request.race_data, request.race_data.horses)
            
            # Average the scores
            scores = ChapterScore()
            scores.form = (chapter_scores.form + prs_scores.form) / 2
            scores.weight = (chapter_scores.weight + prs_scores.weight) / 2
            scores.jockey_trainer = (chapter_scores.jockey_trainer + prs_scores.jockey_trainer) / 2
            scores.track_conditions = (chapter_scores.track_conditions + prs_scores.track_conditions) / 2
            scores.barriers_maps = (chapter_scores.barriers_maps + prs_scores.barriers_maps) / 2
            scores.patterns = (chapter_scores.patterns + prs_scores.patterns) / 2
            scores.total = (chapter_scores.total + prs_scores.total) / 2
            
            fair_price = (chapter_scorer.calculate_fair_price(chapter_scores.total) + 
                         prs_scorer.calculate_fair_price(prs_scores.total)) / 2
            rec1, conf1 = chapter_scorer.generate_recommendation(chapter_scores.total, 
                                                                 chapter_scorer.calculate_fair_price(chapter_scores.total), 
                                                                 horse.current_odds)
            rec2, conf2 = prs_scorer.generate_recommendation(prs_scores.total,
                                                             prs_scorer.calculate_fair_price(prs_scores.total),
                                                             horse.current_odds)
            recommendation = rec1 if conf1 >= conf2 else rec2
            confidence = (conf1 + conf2) / 2
        else:
            scores = scorer.analyze_horse(horse, request.race_data, request.race_data.horses)
            fair_price = scorer.calculate_fair_price(scores.total)
            recommendation, confidence = scorer.generate_recommendation(
                scores.total, fair_price, horse.current_odds
            )
        
        horse_analysis = HorseAnalysis(
            horse_name=horse.name,
            barrier=horse.barrier,
            jockey=horse.jockey,
            trainer=horse.trainer,
            scores=scores,
            fair_price=fair_price,
            market_price=horse.current_odds,
            value_rating=recommendation,
            recommendation=recommendation,
            confidence=confidence
        )
        results.append(horse_analysis)
    
    # Sort by total score
    results.sort(key=lambda x: x.scores.total, reverse=True)
    
    # Processing time
    processing_time = (datetime.now() - start_time).total_seconds()
    
    # Create analysis result
    analysis_id = str(uuid.uuid4())
    analysis = AnalysisResult(
        id=analysis_id,
        user_id=current_user.id,
        system_used=request.system,
        race_data=request.race_data,
        results=results,
        top_pick=results[0] if results else None,
        processing_time=processing_time,
        created_at=datetime.now()
    )
    
    # Save to database
    analysis_dict = analysis.model_dump()
    analysis_dict["created_at"] = analysis_dict["created_at"].isoformat()
    analysis_dict["race_data"] = analysis_dict["race_data"]
    
    await db.analyses.insert_one(analysis_dict)
    
    return analysis

@router.get("/analysis/history", response_model=List[AnalysisResult])
async def get_analysis_history(
    limit: int = 20,
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get user's analysis history"""
    analyses = await db.analyses.find(
        {"user_id": current_user.id},
        {"_id": 0}
    ).sort("created_at", -1).limit(limit).to_list(limit)
    
    # Convert ISO strings back to datetime
    for analysis in analyses:
        if isinstance(analysis.get("created_at"), str):
            analysis["created_at"] = datetime.fromisoformat(analysis["created_at"])
    
    return [AnalysisResult(**a) for a in analyses]

@router.get("/analysis/{analysis_id}", response_model=AnalysisResult)
async def get_analysis(
    analysis_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get specific analysis by ID"""
    analysis = await db.analyses.find_one(
        {"id": analysis_id, "user_id": current_user.id},
        {"_id": 0}
    )
    
    if not analysis:
        raise HTTPException(status_code=404, detail="Analysis not found")
    
    if isinstance(analysis.get("created_at"), str):
        analysis["created_at"] = datetime.fromisoformat(analysis["created_at"])
    
    return AnalysisResult(**analysis)

# ============ DATA ROUTES ============

@router.get("/data/todays-races")
async def get_todays_races(track: Optional[str] = None):
    """Get today's race meetings"""
    races = await scraper.get_todays_races(track)
    return {"races": races, "date": datetime.now().date().isoformat()}

@router.get("/data/race-card/{track}/{race_number}")
async def get_race_card(track: str, race_number: int):
    """Get detailed race card"""
    race_card = await scraper.scrape_race_card(track, race_number)
    return race_card

@router.get("/data/auto-fetch/{track}/{race_number}")
async def auto_fetch_race(track: str, race_number: int):
    """Auto-fetch live race data from public sources"""
    try:
        # Try to fetch live data
        race_data = await live_fetcher.fetch_race_details(track, race_number)
        
        if race_data:
            return {
                "success": True,
                "source": "live",
                "data": race_data
            }
        else:
            # Fallback to sample data
            sample_data = await scraper.scrape_race_card(track, race_number)
            return {
                "success": True,
                "source": "sample",
                "data": sample_data,
                "message": "Live data unavailable. Using sample data for demonstration."
            }
    except Exception as e:
        logger.error(f"Auto-fetch error: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to fetch race data: {str(e)}")

@router.get("/data/todays-meetings")
async def get_todays_meetings_live():
    """Get today's race meetings from live sources with availability info"""
    try:
        meetings = await live_fetcher.fetch_todays_meetings()
        
        # Add helpful message about data availability
        message = "Today's scheduled races. Note: Detailed race cards may not be available until closer to race time."
        
        return {
            "success": True,
            "message": message,
            "date": datetime.now().date().isoformat(),
            "date_label": "Today",
            "meetings": meetings
        }
    except Exception as e:
        logger.error(f"Failed to fetch today's meetings: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/data/tomorrows-meetings")
async def get_tomorrows_meetings_live():
    """Get tomorrow's race meetings from live sources"""
    try:
        from datetime import timedelta
        meetings = await live_fetcher.fetch_tomorrows_meetings()
        tomorrow = datetime.now().date() + timedelta(days=1)
        
        message = "Tomorrow's scheduled races. Full race cards typically available the day before."
        
        return {
            "success": True,
            "message": message,
            "date": tomorrow.isoformat(),
            "date_label": "Tomorrow",
            "meetings": meetings
        }
    except Exception as e:
        logger.error(f"Failed to fetch tomorrow's meetings: {e}")
        # Return sample data on error
        return {
            "success": True,
            "date": datetime.now().date().isoformat(),
            "meetings": await scraper.get_todays_races(),
            "source": "sample"
        }

# ============ MULTI-SOURCE & MEETING ROUTES ============

@router.get("/data/meeting/{track}")
async def get_meeting_races(track: str, date: Optional[str] = None):
    """
    Get ALL races for a meeting (full meeting support)
    Supports multiple sources: punters.com.au, racing.com
    Available 24+ hours in advance
    """
    try:
        from datetime import date as date_class
        
        # Parse date or use today
        if date:
            target_date = date_class.fromisoformat(date)
        else:
            target_date = date_class.today()
        
        # Fetch all races for the meeting
        races = await multi_source_fetcher.fetch_meeting_races(track, target_date)
        
        if races and len(races) > 0 and races[0].get('source') != 'sample':
            source = races[0].get('source', 'live')
            return {
                "success": True,
                "source": source,
                "track": track,
                "date": target_date.isoformat(),
                "num_races": len(races),
                "races": races,
                "message": f"Fetched {len(races)} races from {source}"
            }
        else:
            # Return sample meeting
            return {
                "success": True,
                "source": "sample",
                "track": track,
                "date": target_date.isoformat(),
                "num_races": len(races),
                "races": races,
                "message": "Live meeting data unavailable. Using sample meeting structure."
            }
    
    except Exception as e:
        logger.error(f"Failed to fetch meeting for {track}: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/data/multi-source/{track}/{race_number}")
async def get_race_multi_source(track: str, race_number: int, date: Optional[str] = None):
    """
    Fetch race from multiple sources with fallback
    Priority: punters.com.au → racing.com → sample
    """
    try:
        from datetime import date as date_class
        
        if date:
            target_date = date_class.fromisoformat(date)
        else:
            target_date = date_class.today()
        
        # Try multi-source fetcher
        race_data = await multi_source_fetcher.fetch_race_details(track, race_number, target_date)
        
        if race_data:
            return {
                "success": True,
                "source": race_data.get("source", "live"),
                "data": race_data
            }
        else:
            # Fallback to existing fetcher
            sample_data = await scraper.scrape_race_card(track, race_number)
            return {
                "success": True,
                "source": "sample",
                "data": sample_data,
                "message": "Using sample data - no live sources available"
            }
    
    except Exception as e:
        logger.error(f"Multi-source fetch error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/analysis/run-meeting")
async def run_full_meeting_analysis(
    request: Dict[str, Any],
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """
    Run analysis on ALL races in a meeting
    Ultra-fast batch processing for professional punters
    """
    start_time = datetime.now()
    
    try:
        track = request.get("track")
        meeting_date = request.get("date")
        system = request.get("system", "cfs")
        
        if not track:
            raise HTTPException(status_code=400, detail="Track name required")
        
        # Fetch all races in the meeting
        from datetime import date as date_class
        target_date = date_class.fromisoformat(meeting_date) if meeting_date else date_class.today()
        races = await multi_source_fetcher.fetch_meeting_races(track, target_date)
        
        if not races:
            raise HTTPException(status_code=404, detail="No races found for this meeting")
        
        # Analyze each race
        meeting_results = []
        
        for race_info in races:
            race_number = race_info.get("race_number")
            
            # Fetch full race card
            race_data_dict = await multi_source_fetcher.fetch_race_details(track, race_number, target_date)
            
            if not race_data_dict or not race_data_dict.get("horses"):
                # Skip races without horse data
                meeting_results.append({
                    "race_number": race_number,
                    "status": "no_data",
                    "message": "Race card not available yet"
                })
                continue
            
            # Convert to RaceData model
            race_data = RaceData(**race_data_dict)
            
            # Run analysis based on system
            if system == "prs":
                scorer = PRSSystem()
            else:
                scorer = ChapterScoringSystem()
            
            # Analyze horses
            results = []
            for horse in race_data.horses:
                scores = scorer.analyze_horse(horse, race_data, race_data.horses)
                fair_price = scorer.calculate_fair_price(scores.total)
                recommendation, confidence = scorer.generate_recommendation(
                    scores.total, fair_price, horse.current_odds
                )
                
                horse_analysis = HorseAnalysis(
                    horse_name=horse.name,
                    barrier=horse.barrier,
                    jockey=horse.jockey,
                    trainer=horse.trainer,
                    scores=scores,
                    fair_price=fair_price,
                    market_price=horse.current_odds,
                    value_rating=recommendation,
                    recommendation=recommendation,
                    confidence=confidence
                )
                results.append(horse_analysis)
            
            # Sort by score
            results.sort(key=lambda x: x.scores.total, reverse=True)
            
            meeting_results.append({
                "race_number": race_number,
                "distance": race_info.get("distance"),
                "race_class": race_info.get("race_class"),
                "status": "analyzed",
                "top_pick": results[0].model_dump() if results else None,
                "num_runners": len(results),
                "all_results": [r.model_dump() for r in results[:5]]  # Top 5 only for speed
            })
        
        processing_time = (datetime.now() - start_time).total_seconds()
        
        # Save to database
        meeting_analysis = {
            "id": str(uuid.uuid4()),
            "user_id": current_user.id,
            "type": "full_meeting",
            "track": track,
            "date": target_date.isoformat(),
            "system_used": system,
            "num_races": len(meeting_results),
            "results": meeting_results,
            "processing_time": processing_time,
            "created_at": datetime.now().isoformat()
        }
        
        await db.meeting_analyses.insert_one(meeting_analysis)
        
        return {
            "success": True,
            "meeting_id": meeting_analysis["id"],
            "track": track,
            "date": target_date.isoformat(),
            "system": system,
            "num_races": len(meeting_results),
            "results": meeting_results,
            "processing_time": processing_time,
            "message": f"Analyzed {len(meeting_results)} races in {processing_time:.2f}s"
        }
    
    except Exception as e:
        logger.error(f"Meeting analysis error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# ============ SUBSCRIPTION ROUTES ============

@router.get("/subscription/plans")
async def get_subscription_plans():
    """Get available subscription plans"""
    plans = []
    for tier, config in PRICING_CONFIG.items():
        plans.append({
            "tier": tier,
            "price": config["price"],
            "interval": "month",
            "features": config["features"],
            "limits": config["limits"]
        })
    return {"plans": plans}

@router.get("/subscription/info", response_model=SubscriptionInfo)
async def get_subscription_info(current_user: User = Depends(get_current_user)):
    """Get current subscription info"""
    config = PRICING_CONFIG[current_user.subscription_tier]
    return SubscriptionInfo(
        tier=current_user.subscription_tier,
        status=current_user.subscription_status,
        expires=current_user.subscription_expires,
        features=config["features"],
        limits=config["limits"]
    )

@router.post("/subscription/create-checkout")
async def create_checkout_session(
    checkout: SubscriptionCheckout,
    current_user: User = Depends(get_current_user)
):
    """Create Stripe checkout session"""
    if not stripe.api_key:
        raise HTTPException(status_code=503, detail="Payment system not configured")
    
    tier_config = PRICING_CONFIG[checkout.tier]
    
    try:
        # Create Stripe checkout session
        session = stripe.checkout.Session.create(
            payment_method_types=["card"],
            line_items=[{
                "price_data": {
                    "currency": "aud",
                    "unit_amount": int(tier_config["price"] * 100),  # Convert to cents
                    "recurring": {"interval": checkout.interval},
                    "product_data": {
                        "name": f"Racing Mail {checkout.tier.value.title()} Plan",
                        "description": ", ".join(tier_config["features"])
                    }
                },
                "quantity": 1
            }],
            mode="subscription",
            success_url=f"{os.getenv('FRONTEND_URL', 'http://localhost:3000')}/dashboard?success=true",
            cancel_url=f"{os.getenv('FRONTEND_URL', 'http://localhost:3000')}/pricing?canceled=true",
            client_reference_id=current_user.id,
            metadata={"user_id": current_user.id, "tier": checkout.tier}
        )
        
        return {"checkout_url": session.url, "session_id": session.id}
    except Exception as e:
        logger.error(f"Stripe error: {e}")
        raise HTTPException(status_code=500, detail="Payment processing error")

# ============ TRIAL MANAGEMENT ROUTES (ADMIN ONLY) ============

@router.post("/admin/grant-trial")
async def grant_trial_to_user(
    request: Dict[str, Any],
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """
    Grant 7-day free trial to a user (Admin only)
    For promoting to corporate clients
    """
    # Check if current user is admin
    if not current_user.subscription_tier == "enterprise":
        raise HTTPException(status_code=403, detail="Admin access required")
    
    try:
        target_email = request.get("email")
        duration_days = request.get("duration_days", 7)
        
        if not target_email:
            raise HTTPException(status_code=400, detail="User email required")
        
        # Find target user
        target_user = await db.users.find_one({"email": target_email}, {"_id": 0})
        if not target_user:
            raise HTTPException(status_code=404, detail="User not found")
        
        # Grant trial
        trial_updates = trial_manager.grant_trial(target_user, duration_days)
        
        # Update database
        await db.users.update_one(
            {"email": target_email},
            {"$set": trial_updates}
        )
        
        return {
            "success": True,
            "message": f"{duration_days}-day trial granted to {target_email}",
            "expires": trial_updates["subscription_expires"],
            "tier_granted": trial_updates["subscription_tier"]
        }
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Trial grant error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/admin/trial-status/{email}")
async def check_user_trial_status(
    email: str,
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Check trial status for a user (Admin only)"""
    if not current_user.subscription_tier == "enterprise":
        raise HTTPException(status_code=403, detail="Admin access required")
    
    target_user = await db.users.find_one({"email": email}, {"_id": 0})
    if not target_user:
        raise HTTPException(status_code=404, detail="User not found")
    
    is_active, message = trial_manager.check_trial_status(target_user)
    
    return {
        "email": email,
        "trial_active": is_active,
        "status": message,
        "subscription_tier": target_user.get("subscription_tier"),
        "subscription_status": target_user.get("subscription_status"),
        "expires": target_user.get("subscription_expires")
    }

# ============ CUSTOM FORMULA ROUTES ============

@router.get("/custom-formulas/available-factors")
async def get_available_factors():
    """Get all available factors for custom formulas"""
    return {
        "factors": CustomScoringSystem.AVAILABLE_FACTORS,
        "categories": list(set(f["category"] for f in CustomScoringSystem.AVAILABLE_FACTORS.values()))
    }

@router.post("/custom-formulas/save")
async def save_custom_formula(
    formula_data: Dict[str, Any],
    current_user: User = Depends(require_subscription("pro")),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Save a custom formula (Pro+ feature)"""
    formula_id = str(uuid.uuid4())
    
    formula_doc = {
        "id": formula_id,
        "user_id": current_user.id,
        "name": formula_data.get("name", "My Custom Formula"),
        "description": formula_data.get("description", ""),
        "weights": formula_data.get("weights", {}),
        "created_at": datetime.now().isoformat(),
        "updated_at": datetime.now().isoformat()
    }
    
    await db.custom_formulas.insert_one(formula_doc)
    
    return {
        "success": True,
        "formula_id": formula_id,
        "message": "Custom formula saved successfully"
    }

@router.get("/custom-formulas/list")
async def list_custom_formulas(
    current_user: User = Depends(require_subscription("pro")),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """List user's custom formulas (Pro+ feature)"""
    formulas = await db.custom_formulas.find(
        {"user_id": current_user.id},
        {"_id": 0}
    ).to_list(100)
    
    return {"formulas": formulas}

@router.get("/custom-formulas/{formula_id}")
async def get_custom_formula(
    formula_id: str,
    current_user: User = Depends(require_subscription("pro")),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get a specific custom formula"""
    formula = await db.custom_formulas.find_one(
        {"id": formula_id, "user_id": current_user.id},
        {"_id": 0}
    )
    
    if not formula:
        raise HTTPException(status_code=404, detail="Formula not found")
    
    return formula

@router.delete("/custom-formulas/{formula_id}")
async def delete_custom_formula(
    formula_id: str,
    current_user: User = Depends(require_subscription("pro")),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Delete a custom formula"""
    result = await db.custom_formulas.delete_one(
        {"id": formula_id, "user_id": current_user.id}
    )
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Formula not found")
    
    return {"success": True, "message": "Formula deleted"}

@router.post("/analysis/run-custom")
async def run_custom_analysis(
    request: Dict[str, Any],
    current_user: User = Depends(require_subscription("pro")),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Run analysis with custom formula (Pro+ feature)"""
    start_time = datetime.now()
    
    # Get formula
    formula_id = request.get("formula_id")
    if formula_id:
        formula = await db.custom_formulas.find_one({"id": formula_id, "user_id": current_user.id})
        if not formula:
            raise HTTPException(status_code=404, detail="Formula not found")
        weights = formula["weights"]
        formula_name = formula["name"]
    else:
        # Use weights directly from request
        weights = request.get("weights", {})
        formula_name = "Custom Analysis"
    
    # Initialize custom scorer
    scorer = CustomScoringSystem(custom_weights=weights)
    
    # Parse race data
    race_data_dict = request["race_data"]
    race_data = RaceData(**race_data_dict)
    
    # Analyze each horse
    results = []
    for horse in race_data.horses:
        scores = scorer.analyze_horse(horse, race_data, race_data.horses)
        fair_price = scorer.calculate_fair_price(scores.total)
        recommendation, confidence = scorer.generate_recommendation(
            scores.total, fair_price, horse.current_odds
        )
        
        horse_analysis = HorseAnalysis(
            horse_name=horse.name,
            barrier=horse.barrier,
            jockey=horse.jockey,
            trainer=horse.trainer,
            scores=scores,
            fair_price=fair_price,
            market_price=horse.current_odds,
            value_rating=recommendation,
            recommendation=recommendation,
            confidence=confidence
        )
        results.append(horse_analysis)
    
    # Sort by total score
    results.sort(key=lambda x: x.scores.total, reverse=True)
    
    # Processing time
    processing_time = (datetime.now() - start_time).total_seconds()
    
    # Create analysis result
    analysis_id = str(uuid.uuid4())
    analysis = {
        "id": analysis_id,
        "user_id": current_user.id,
        "system_used": f"custom_{formula_id}" if formula_id else "custom",
        "formula_name": formula_name,
        "race_data": race_data_dict,
        "results": [r.model_dump() for r in results],
        "top_pick": results[0].model_dump() if results else None,
        "processing_time": processing_time,
        "created_at": datetime.now().isoformat()
    }
    
    # Save to database
    await db.analyses.insert_one(analysis)
    
    return AnalysisResult(
        id=analysis_id,
        user_id=current_user.id,
        system_used=AnalysisSystem.HYBRID,  # Use hybrid for display
        race_data=race_data,
        results=results,
        top_pick=results[0] if results else None,
        processing_time=processing_time,
        created_at=datetime.now()
    )

# ============ STATS ROUTES ============

@router.get("/stats/dashboard")
async def get_dashboard_stats(
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get dashboard statistics"""
    # Total analyses
    total_analyses = await db.analyses.count_documents({"user_id": current_user.id})
    
    # Today's analyses
    today_start = datetime.now().replace(hour=0, minute=0, second=0, microsecond=0)
    today_analyses = await db.analyses.count_documents({
        "user_id": current_user.id,
        "created_at": {"$gte": today_start.isoformat()}
    })
    
    # Get subscription limits
    config = PRICING_CONFIG[current_user.subscription_tier]
    
    return {
        "total_analyses": total_analyses,
        "today_analyses": today_analyses,
        "daily_limit": config["limits"]["daily_analyses"],
        "subscription_tier": current_user.subscription_tier,
        "subscription_status": current_user.subscription_status
    }
