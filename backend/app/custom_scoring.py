"""Custom User-Defined Scoring System"""
from typing import Dict, List, Optional
from app.models import HorseData, RaceData, ChapterScore

class CustomScoringSystem:
    """
    Allows users to create their own scoring formulas
    by adjusting weights for each factor
    """
    
    # All measurable variables available for customization
    AVAILABLE_FACTORS = {
        "form_recent": {
            "name": "Recent Form",
            "description": "Last 3 starts performance",
            "max_points": 15,
            "default_weight": 1.0,
            "category": "Form Analysis"
        },
        "form_consistency": {
            "name": "Form Consistency",
            "description": "Reliability across recent starts",
            "max_points": 10,
            "default_weight": 1.0,
            "category": "Form Analysis"
        },
        "weight_carried": {
            "name": "Weight Impact",
            "description": "Weight vs field average",
            "max_points": 10,
            "default_weight": 1.0,
            "category": "Weight"
        },
        "jockey_skill": {
            "name": "Jockey Quality",
            "description": "Jockey strike rate and tier",
            "max_points": 10,
            "default_weight": 1.0,
            "category": "Connections"
        },
        "trainer_skill": {
            "name": "Trainer Quality",
            "description": "Trainer strike rate and patterns",
            "max_points": 10,
            "default_weight": 1.0,
            "category": "Connections"
        },
        "jockey_trainer_combo": {
            "name": "Jockey/Trainer Synergy",
            "description": "Success rate of partnership",
            "max_points": 5,
            "default_weight": 1.0,
            "category": "Connections"
        },
        "track_record": {
            "name": "Track Experience",
            "description": "Performance at this track",
            "max_points": 8,
            "default_weight": 1.0,
            "category": "Track/Conditions"
        },
        "condition_suitability": {
            "name": "Track Condition Suit",
            "description": "Good/Soft/Heavy suitability",
            "max_points": 7,
            "default_weight": 1.0,
            "category": "Track/Conditions"
        },
        "barrier_advantage": {
            "name": "Barrier Draw",
            "description": "Gate position advantage",
            "max_points": 6,
            "default_weight": 1.0,
            "category": "Race Setup"
        },
        "pace_position": {
            "name": "Speed Map Position",
            "description": "Running style advantage",
            "max_points": 6,
            "default_weight": 1.0,
            "category": "Race Setup"
        },
        "distance_suitability": {
            "name": "Distance Match",
            "description": "Optimal distance range",
            "max_points": 8,
            "default_weight": 1.0,
            "category": "Patterns"
        },
        "class_level": {
            "name": "Class Assessment",
            "description": "Quality vs race grade",
            "max_points": 10,
            "default_weight": 1.0,
            "category": "Patterns"
        },
        "fitness_trend": {
            "name": "Improvement Trend",
            "description": "Recent performance trajectory",
            "max_points": 6,
            "default_weight": 1.0,
            "category": "Patterns"
        },
        "career_stats": {
            "name": "Career Record",
            "description": "Overall win/place record",
            "max_points": 5,
            "default_weight": 1.0,
            "category": "Statistics"
        },
        "prize_money": {
            "name": "Career Earnings",
            "description": "Prize money earned",
            "max_points": 3,
            "default_weight": 1.0,
            "category": "Statistics"
        },
        "market_support": {
            "name": "Market Confidence",
            "description": "Betting market position",
            "max_points": 8,
            "default_weight": 1.0,
            "category": "Market"
        },
        "value_rating": {
            "name": "Value Assessment",
            "description": "Price vs ability",
            "max_points": 7,
            "default_weight": 1.0,
            "category": "Market"
        }
    }
    
    def __init__(self, custom_weights: Optional[Dict[str, float]] = None):
        """
        Initialize with custom weights or defaults
        
        custom_weights: Dict mapping factor_id -> weight multiplier (0.0 to 2.0)
        """
        self.custom_weights = custom_weights or {}
        self.factors = self.AVAILABLE_FACTORS.copy()
        
        # Apply custom weights
        for factor_id, weight in self.custom_weights.items():
            if factor_id in self.factors:
                self.factors[factor_id]["current_weight"] = weight
    
    def analyze_horse(self, horse: HorseData, race: RaceData, all_horses: List[HorseData]) -> ChapterScore:
        """
        Analyze horse using custom weighted formula
        """
        scores = ChapterScore()
        factor_scores = {}
        
        # Calculate all individual factors
        factor_scores["form_recent"] = self._calc_recent_form(horse)
        factor_scores["form_consistency"] = self._calc_consistency(horse)
        factor_scores["weight_carried"] = self._calc_weight(horse, all_horses)
        factor_scores["jockey_skill"] = self._calc_jockey(horse)
        factor_scores["trainer_skill"] = self._calc_trainer(horse)
        factor_scores["jockey_trainer_combo"] = self._calc_combo(horse)
        factor_scores["track_record"] = self._calc_track(horse, race)
        factor_scores["condition_suitability"] = self._calc_condition(horse, race)
        factor_scores["barrier_advantage"] = self._calc_barrier(horse, race, all_horses)
        factor_scores["pace_position"] = self._calc_pace(horse, all_horses)
        factor_scores["distance_suitability"] = self._calc_distance(horse, race)
        factor_scores["class_level"] = self._calc_class(horse, race)
        factor_scores["fitness_trend"] = self._calc_trend(horse)
        factor_scores["career_stats"] = self._calc_career(horse)
        factor_scores["prize_money"] = self._calc_earnings(horse)
        factor_scores["market_support"] = self._calc_market(horse, all_horses)
        factor_scores["value_rating"] = self._calc_value(horse)
        
        # Apply custom weights and sum
        total_score = 0
        total_max = 0
        
        for factor_id, base_score in factor_scores.items():
            factor = self.factors.get(factor_id, {})
            max_points = factor.get("max_points", 10)
            weight = self.custom_weights.get(factor_id, 1.0)
            
            # Apply weight (0.0 = disabled, 2.0 = double importance)
            weighted_score = (base_score / max_points) * max_points * weight
            total_score += weighted_score
            total_max += max_points * weight
        
        # Normalize to 0-100 scale
        if total_max > 0:
            scores.total = (total_score / total_max) * 100
        else:
            scores.total = 50.0
        
        # Store factor breakdown in unused fields for display
        scores.form = factor_scores["form_recent"] * self.custom_weights.get("form_recent", 1.0)
        scores.weight = factor_scores["weight_carried"] * self.custom_weights.get("weight_carried", 1.0)
        scores.jockey_trainer = (factor_scores["jockey_skill"] + factor_scores["trainer_skill"]) * 0.5
        scores.track_conditions = factor_scores["track_record"] * self.custom_weights.get("track_record", 1.0)
        scores.market = factor_scores["market_support"] * self.custom_weights.get("market_support", 1.0)
        
        return scores
    
    # Individual factor calculation methods
    def _calc_recent_form(self, horse: HorseData) -> float:
        """Calculate recent form score (0-15)"""
        if not horse.last_starts or len(horse.last_starts) == 0:
            return 5.0
        
        score = 7.5
        recent = horse.last_starts[:3]
        
        if recent:
            last_finish = recent[0].get("finish", 10)
            if last_finish == 1:
                score += 5.0
            elif last_finish <= 3:
                score += 3.0
            elif last_finish <= 5:
                score += 1.0
        
        if len(recent) >= 3:
            avg_finish = sum(s.get("finish", 10) for s in recent) / len(recent)
            if avg_finish <= 3.0:
                score += 2.5
        
        return min(15.0, score)
    
    def _calc_consistency(self, horse: HorseData) -> float:
        """Calculate form consistency (0-10)"""
        if not horse.last_starts or len(horse.last_starts) < 3:
            return 5.0
        
        recent = horse.last_starts[:5]
        finishes = [s.get("finish", 10) for s in recent]
        
        # Check variance
        avg = sum(finishes) / len(finishes)
        variance = sum((f - avg) ** 2 for f in finishes) / len(finishes)
        
        if variance < 2.0:
            return 9.0  # Very consistent
        elif variance < 5.0:
            return 7.0
        elif variance < 10.0:
            return 5.0
        else:
            return 3.0
    
    def _calc_weight(self, horse: HorseData, all_horses: List[HorseData]) -> float:
        """Calculate weight advantage (0-10)"""
        avg_weight = sum(h.weight for h in all_horses) / len(all_horses)
        diff = horse.weight - avg_weight
        
        score = 5.0
        if diff < -2.0:
            score += 3.0
        elif diff < -1.0:
            score += 1.5
        elif diff > 2.0:
            score -= 2.0
        elif diff > 1.0:
            score -= 1.0
        
        return max(0, min(10, score))
    
    def _calc_jockey(self, horse: HorseData) -> float:
        """Calculate jockey quality (0-10)"""
        jockey = horse.jockey.lower()
        elite = ["mcdonald", "kah", "oliver", "pike", "bowman"]
        premium = ["williams", "dee", "shinn", "avdulla"]
        
        if any(name in jockey for name in elite):
            return 9.0
        elif any(name in jockey for name in premium):
            return 7.0
        else:
            return 5.0
    
    def _calc_trainer(self, horse: HorseData) -> float:
        """Calculate trainer quality (0-10)"""
        trainer = horse.trainer.lower()
        elite = ["waller", "waterhouse", "freedman", "moody"]
        premium = ["price", "snowden", "cummings", "hawkes"]
        
        if any(name in trainer for name in elite):
            return 9.0
        elif any(name in trainer for name in premium):
            return 7.0
        else:
            return 5.0
    
    def _calc_combo(self, horse: HorseData) -> float:
        """Calculate jockey/trainer combo (0-5)"""
        # Simplified - would use historical data in production
        return 2.5
    
    def _calc_track(self, horse: HorseData, race: RaceData) -> float:
        """Calculate track experience (0-8)"""
        if not horse.last_starts:
            return 4.0
        
        track_runs = [s for s in horse.last_starts if s.get("track", "").lower() == race.track.lower()]
        
        if not track_runs:
            return 3.0
        
        wins = sum(1 for s in track_runs if s.get("finish") == 1)
        places = sum(1 for s in track_runs if s.get("finish") <= 3)
        
        if wins >= 2:
            return 8.0
        elif wins >= 1:
            return 6.5
        elif places >= 2:
            return 5.0
        else:
            return 3.5
    
    def _calc_condition(self, horse: HorseData, race: RaceData) -> float:
        """Calculate track condition suit (0-7)"""
        if not horse.last_starts:
            return 3.5
        
        condition_type = "Good" if "good" in race.track_condition.lower() else "Soft" if "soft" in race.track_condition.lower() else "Heavy"
        
        similar_runs = [s for s in horse.last_starts if condition_type.lower() in s.get("condition", "").lower()]
        
        if similar_runs:
            avg_finish = sum(s.get("finish", 10) for s in similar_runs) / len(similar_runs)
            if avg_finish <= 2.5:
                return 7.0
            elif avg_finish <= 4.0:
                return 5.0
            else:
                return 3.0
        
        return 3.5
    
    def _calc_barrier(self, horse: HorseData, race: RaceData, all_horses: List[HorseData]) -> float:
        """Calculate barrier advantage (0-6)"""
        barrier = horse.barrier
        field_size = len(all_horses)
        
        # Ideal barriers vary by distance
        if race.distance <= 1200:
            ideal = range(3, 8)
        elif race.distance <= 1600:
            ideal = range(4, 10)
        else:
            ideal = range(5, 12)
        
        if barrier in ideal:
            return 5.5
        elif barrier <= 2 or barrier >= field_size - 2:
            return 2.5
        else:
            return 4.0
    
    def _calc_pace(self, horse: HorseData, all_horses: List[HorseData]) -> float:
        """Calculate pace position (0-6)"""
        # Simplified - would analyze running style in production
        return 3.0
    
    def _calc_distance(self, horse: HorseData, race: RaceData) -> float:
        """Calculate distance suitability (0-8)"""
        if not horse.last_starts:
            return 4.0
        
        similar = [s for s in horse.last_starts if abs(s.get("distance", 0) - race.distance) <= 200]
        
        if not similar:
            return 3.0
        
        wins = sum(1 for s in similar if s.get("finish") == 1)
        places = sum(1 for s in similar if s.get("finish") <= 3)
        
        if wins >= 1:
            return 7.5
        elif places >= 2:
            return 5.5
        else:
            return 3.5
    
    def _calc_class(self, horse: HorseData, race: RaceData) -> float:
        """Calculate class level (0-10)"""
        wins = horse.career_stats.get("wins", 0)
        starts = horse.career_stats.get("starts", 1)
        
        if starts == 0:
            return 5.0
        
        strike_rate = wins / starts
        
        if strike_rate >= 0.30:
            return 9.0
        elif strike_rate >= 0.20:
            return 7.5
        elif strike_rate >= 0.15:
            return 6.0
        else:
            return 4.0
    
    def _calc_trend(self, horse: HorseData) -> float:
        """Calculate improvement trend (0-6)"""
        if not horse.last_starts or len(horse.last_starts) < 3:
            return 3.0
        
        recent = horse.last_starts[:4]
        finishes = [s.get("finish", 10) for s in recent]
        
        if len(finishes) >= 3 and finishes[0] < finishes[1] < finishes[2]:
            return 6.0
        elif len(finishes) >= 2 and finishes[0] < finishes[1]:
            return 4.5
        else:
            return 3.0
    
    def _calc_career(self, horse: HorseData) -> float:
        """Calculate career record (0-5)"""
        wins = horse.career_stats.get("wins", 0)
        places = horse.career_stats.get("places", 0)
        starts = horse.career_stats.get("starts", 1)
        
        if starts == 0:
            return 2.5
        
        place_rate = places / starts
        
        if place_rate >= 0.50:
            return 5.0
        elif place_rate >= 0.35:
            return 4.0
        else:
            return 2.5
    
    def _calc_earnings(self, horse: HorseData) -> float:
        """Calculate prize money factor (0-3)"""
        earnings = horse.career_stats.get("earnings", 0)
        
        if earnings > 500000:
            return 3.0
        elif earnings > 250000:
            return 2.5
        elif earnings > 100000:
            return 2.0
        else:
            return 1.0
    
    def _calc_market(self, horse: HorseData, all_horses: List[HorseData]) -> float:
        """Calculate market confidence (0-8)"""
        if not horse.current_odds:
            return 4.0
        
        odds = horse.current_odds
        
        if odds <= 3.0:
            return 7.5
        elif odds <= 5.0:
            return 6.0
        elif odds <= 10.0:
            return 4.5
        else:
            return 2.0
    
    def _calc_value(self, horse: HorseData) -> float:
        """Calculate value assessment (0-7)"""
        # Would compare calculated vs market odds in production
        return 3.5
    
    def calculate_fair_price(self, score: float) -> float:
        """Convert custom score to fair price"""
        # Similar to CFS/PRS
        if score >= 80:
            win_prob = 0.40
        elif score >= 70:
            win_prob = 0.30
        elif score >= 60:
            win_prob = 0.22
        elif score >= 50:
            win_prob = 0.15
        elif score >= 40:
            win_prob = 0.10
        else:
            win_prob = 0.05
        
        return round(1.0 / win_prob, 2) if win_prob > 0 else 100.0
    
    def generate_recommendation(self, score: float, fair_price: float, market_price: Optional[float]) -> tuple:
        """Generate betting recommendation"""
        if not market_price:
            if score >= 70:
                return "STRONG_POTENTIAL", 0.75
            elif score >= 60:
                return "POTENTIAL_BET", 0.65
            else:
                return "WATCH", 0.50
        
        value_edge = (market_price / fair_price - 1.0) * 100
        
        if value_edge >= 25 and score >= 65:
            return "STRONG_VALUE_BET", 0.90
        elif value_edge >= 15 and score >= 60:
            return "VALUE_BET", 0.82
        elif value_edge >= 8 and score >= 55:
            return "SMALL_BET", 0.68
        elif score >= 72:
            return "QUALITY_BET", 0.78
        elif value_edge < -20:
            return "AVOID", 0.25
        else:
            return "NO_BET", 0.45
