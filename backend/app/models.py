from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import Optional, List, Dict, Any
from datetime import datetime
from enum import Enum

class SubscriptionTier(str, Enum):
    FREE = "free"
    BASIC = "basic"
    PRO = "pro"
    ENTERPRISE = "enterprise"

class AnalysisSystem(str, Enum):
    CHAPTER_26 = "chapter_26"
    PRS = "prs"
    HYBRID = "hybrid"

# User Models
class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    email: EmailStr
    full_name: Optional[str] = None
    is_active: bool = True
    subscription_tier: SubscriptionTier = SubscriptionTier.FREE
    subscription_status: str = "active"
    subscription_expires: Optional[datetime] = None
    stripe_customer_id: Optional[str] = None
    preferred_system: AnalysisSystem = AnalysisSystem.CHAPTER_26
    created_at: datetime = Field(default_factory=lambda: datetime.now())

class UserInDB(User):
    hashed_password: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: User

# Race Data Models
class HorseData(BaseModel):
    name: str
    barrier: int
    weight: float
    jockey: str
    trainer: str
    last_starts: Optional[List[Dict[str, Any]]] = []
    current_odds: Optional[float] = None
    career_stats: Optional[Dict[str, Any]] = {}

class RaceData(BaseModel):
    track: str
    race_number: int
    distance: int
    race_class: str
    track_condition: str
    race_time: Optional[str] = None
    rail_position: Optional[str] = None
    horses: List[HorseData]

# Analysis Models
class ChapterScore(BaseModel):
    form: float = 0.0
    weight: float = 0.0
    jockey_trainer: float = 0.0
    track_conditions: float = 0.0
    barriers_maps: float = 0.0
    patterns: float = 0.0
    intangibles: float = 0.0
    surface: float = 0.0
    bias: float = 0.0
    market: float = 0.0
    total: float = 0.0

class HorseAnalysis(BaseModel):
    horse_name: str
    barrier: int
    jockey: str
    trainer: str
    scores: ChapterScore
    fair_price: float
    market_price: Optional[float] = None
    value_rating: str  # STRONG_VALUE, VALUE, FAIR, OVERBET, AVOID
    recommendation: str
    confidence: float

class AnalysisResult(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    user_id: str
    system_used: AnalysisSystem
    race_data: RaceData
    results: List[HorseAnalysis]
    top_pick: Optional[HorseAnalysis] = None
    processing_time: float
    created_at: datetime = Field(default_factory=lambda: datetime.now())

class AnalysisRequest(BaseModel):
    race_data: RaceData
    system: AnalysisSystem = AnalysisSystem.CHAPTER_26

# Subscription Models
class SubscriptionCheckout(BaseModel):
    tier: SubscriptionTier
    interval: str = "month"  # month or year

class SubscriptionInfo(BaseModel):
    tier: SubscriptionTier
    status: str
    expires: Optional[datetime] = None
    features: List[str]
    limits: Dict[str, int]
