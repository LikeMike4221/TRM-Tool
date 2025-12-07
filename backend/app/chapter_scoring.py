"""CFS (Comprehensive Form System) - 26-Factor Scoring System for Horse Racing Analysis"""
import math
from typing import Dict, List, Optional
from app.models import HorseData, RaceData, ChapterScore

class ChapterScoringSystem:
    """Implements the CFS (Comprehensive Form System) with 26 critical factors"""
    
    def __init__(self):
        self.weights = self._load_weights()
        self.benchmarks = self._load_benchmarks()
    
    def _load_weights(self) -> Dict:
        """Define scoring weights for each chapter (totaling 100 points)"""
        return {
            "form": 20.0,
            "weight": 10.0,
            "jockey_trainer": 15.0,
            "track_conditions": 10.0,
            "barriers_maps": 8.0,
            "patterns": 7.0,
            "intangibles": 5.0,
            "surface": 5.0,
            "bias": 5.0,
            "market": 15.0
        }
    
    def _load_benchmarks(self) -> Dict:
        """Load performance benchmarks and ratings"""
        return {
            "class_ratings": {
                "Group 1": 115,
                "Group 2": 110,
                "Group 3": 105,
                "Listed": 100,
                "Open": 95,
                "BM100": 100,
                "BM90": 90,
                "BM80": 80,
                "BM70": 70,
                "Maiden": 55
            },
            "jockey_tiers": {
                "elite": 1.15,
                "premium": 1.10,
                "good": 1.05,
                "average": 1.00,
                "apprentice": 0.95
            },
            "trainer_tiers": {
                "elite": 1.15,
                "premium": 1.10,
                "good": 1.05,
                "average": 1.00
            },
            "barrier_impact": {
                "1200": {"ideal": [3, 6], "poor": [1, 2, 14, 15, 16]},
                "1400": {"ideal": [2, 7], "poor": [1, 15, 16, 17, 18]},
                "1600": {"ideal": [4, 10], "poor": [1, 2, 18, 19, 20]},
                "2000": {"ideal": [5, 12], "poor": [1, 2, 20]}
            }
        }
    
    def analyze_horse(self, horse: HorseData, race: RaceData, all_horses: List[HorseData]) -> ChapterScore:
        """Perform comprehensive CFS analysis on a single horse using 26 factors"""
        scores = ChapterScore()
        
        # Chapter 1-4: Form Analysis (20 points)
        scores.form = self._calculate_form_score(horse, race)
        
        # Chapter 5: Weight Analysis (10 points)
        scores.weight = self._calculate_weight_score(horse, race, all_horses)
        
        # Chapter 6: Jockey/Trainer Analysis (15 points)
        scores.jockey_trainer = self._calculate_connections_score(horse, race)
        
        # Chapter 7: Track Conditions (10 points)
        scores.track_conditions = self._calculate_track_score(horse, race)
        
        # Chapter 8: Barriers & Speed Maps (8 points)
        scores.barriers_maps = self._calculate_barrier_score(horse, race, all_horses)
        
        # Chapter 9-11: Patterns & Psychology (7 points)
        scores.patterns = self._calculate_pattern_score(horse, race)
        
        # Chapter 12-15: Intangibles (5 points)
        scores.intangibles = self._calculate_intangibles_score(horse)
        
        # Chapter 16-20: Surface & Track Bias (5 points)
        scores.surface = self._calculate_surface_score(horse, race)
        scores.bias = self._calculate_bias_score(race)
        
        # Chapter 21-26: Market Analysis (15 points)
        scores.market = self._calculate_market_score(horse, all_horses)
        
        # Calculate total
        scores.total = (
            scores.form +
            scores.weight +
            scores.jockey_trainer +
            scores.track_conditions +
            scores.barriers_maps +
            scores.patterns +
            scores.intangibles +
            scores.surface +
            scores.bias +
            scores.market
        )
        
        return scores
    
    def _calculate_form_score(self, horse: HorseData, race: RaceData) -> float:
        """Calculate form score (0-20 points)"""
        score = 10.0  # Base score
        
        if not horse.last_starts or len(horse.last_starts) == 0:
            return 5.0  # Minimal score for unknown form
        
        # Recent form (last 3 starts)
        recent_starts = horse.last_starts[:3]
        
        # Last start performance
        if recent_starts:
            last_start = recent_starts[0]
            finish = last_start.get("finish", 10)
            
            if finish == 1:
                score += 6.0
            elif finish <= 3:
                score += 4.0
            elif finish <= 5:
                score += 2.0
            else:
                score -= 2.0
        
        # Consistency check
        if len(recent_starts) >= 3:
            finishes = [s.get("finish", 10) for s in recent_starts]
            avg_finish = sum(finishes) / len(finishes)
            
            if avg_finish <= 3.0:
                score += 4.0
            elif avg_finish <= 5.0:
                score += 2.0
        
        return max(0, min(20, score))
    
    def _calculate_weight_score(self, horse: HorseData, race: RaceData, all_horses: List[HorseData]) -> float:
        """Calculate weight score (0-10 points)"""
        score = 5.0  # Base
        
        # Compare to field average
        avg_weight = sum(h.weight for h in all_horses) / len(all_horses)
        weight_diff = horse.weight - avg_weight
        
        # Penalize for carrying significantly more weight
        if weight_diff > 3.0:
            score -= 2.0
        elif weight_diff > 1.5:
            score -= 1.0
        elif weight_diff < -1.5:
            score += 1.0
        
        # Distance consideration
        if race.distance >= 2000:
            # Weight matters more in staying races
            if weight_diff > 2.0:
                score -= 1.0
        
        return max(0, min(10, score))
    
    def _calculate_connections_score(self, horse: HorseData, race: RaceData) -> float:
        """Calculate jockey/trainer score (0-15 points)"""
        score = 7.5  # Base
        
        # Jockey tier (simplified - in production, use database lookup)
        jockey = horse.jockey.lower()
        if any(name in jockey for name in ["mcdonald", "kah", "oliver", "pike", "bowman"]):
            score += 4.0  # Elite jockey
        elif any(name in jockey for name in ["williams", "dee", "shinn", "avdulla"]):
            score += 2.5  # Premium jockey
        else:
            score += 1.0  # Average jockey
        
        # Trainer tier
        trainer = horse.trainer.lower()
        if any(name in trainer for name in ["waller", "waterhouse", "freedman", "moody"]):
            score += 3.5  # Elite trainer
        elif any(name in trainer for name in ["price", "snowden", "cummings", "hawkes"]):
            score += 2.0  # Premium trainer
        else:
            score += 0.5
        
        return max(0, min(15, score))
    
    def _calculate_track_score(self, horse: HorseData, race: RaceData) -> float:
        """Calculate track conditions score (0-10 points)"""
        score = 5.0  # Base
        
        # Check track condition suitability from past performances
        if horse.last_starts:
            condition_performances = [
                s for s in horse.last_starts 
                if s.get("condition", "").lower() == race.track_condition.lower()
            ]
            
            if condition_performances:
                avg_finish = sum(s.get("finish", 10) for s in condition_performances) / len(condition_performances)
                if avg_finish <= 3.0:
                    score += 3.0
                elif avg_finish <= 5.0:
                    score += 1.5
        
        # Track-specific performance
        track_performances = [
            s for s in horse.last_starts
            if s.get("track", "").lower() == race.track.lower()
        ]
        
        if track_performances:
            wins = sum(1 for s in track_performances if s.get("finish") == 1)
            if wins >= 2:
                score += 2.0
            elif wins == 1:
                score += 1.0
        
        return max(0, min(10, score))
    
    def _calculate_barrier_score(self, horse: HorseData, race: RaceData, all_horses: List[HorseData]) -> float:
        """Calculate barrier/speed map score (0-8 points)"""
        score = 4.0  # Base
        
        # Distance-based barrier assessment
        distance_bracket = str((race.distance // 200) * 200)
        barrier_data = self.benchmarks["barrier_impact"].get(distance_bracket, {"ideal": [4, 8], "poor": [1, 2]})
        
        if horse.barrier in barrier_data.get("ideal", []):
            score += 2.5
        elif horse.barrier in barrier_data.get("poor", []):
            score -= 1.5
        
        # Wide barriers in small fields are less disadvantaged
        field_size = len(all_horses)
        if horse.barrier > 10 and field_size <= 12:
            score += 0.5
        
        return max(0, min(8, score))
    
    def _calculate_pattern_score(self, horse: HorseData, race: RaceData) -> float:
        """Calculate fitness/pattern score (0-7 points)"""
        score = 3.5  # Base
        
        if not horse.last_starts:
            return score
        
        # Days since last run (if available)
        # Distance progression
        if len(horse.last_starts) >= 2:
            last_dist = horse.last_starts[0].get("distance", race.distance)
            current_dist = race.distance
            
            # Ideal distance progression
            dist_diff = current_dist - last_dist
            if -200 <= dist_diff <= 200:
                score += 2.0  # Suitable distance change
            elif dist_diff > 400:
                score -= 1.0  # Big step up
        
        # Class progression
        career_wins = horse.career_stats.get("wins", 0)
        if career_wins >= 5:
            score += 1.5  # Proven winner
        elif career_wins >= 2:
            score += 0.5
        
        return max(0, min(7, score))
    
    def _calculate_intangibles_score(self, horse: HorseData) -> float:
        """Calculate intangibles score (0-5 points)"""
        score = 2.5  # Base
        
        # Career stats
        wins = horse.career_stats.get("wins", 0)
        starts = horse.career_stats.get("starts", 1)
        
        win_rate = wins / starts if starts > 0 else 0
        
        if win_rate >= 0.25:
            score += 1.5  # 25%+ win rate is excellent
        elif win_rate >= 0.15:
            score += 1.0
        
        # Prize money (if available)
        earnings = horse.career_stats.get("earnings", 0)
        if earnings > 500000:
            score += 1.0
        elif earnings > 200000:
            score += 0.5
        
        return max(0, min(5, score))
    
    def _calculate_surface_score(self, horse: HorseData, race: RaceData) -> float:
        """Calculate surface suitability score (0-5 points)"""
        score = 2.5  # Base
        
        # Track condition assessment
        condition = race.track_condition.lower()
        
        if horse.last_starts:
            # Performance on similar conditions
            similar_runs = [
                s for s in horse.last_starts
                if condition in s.get("condition", "").lower()
            ]
            
            if similar_runs:
                wins = sum(1 for s in similar_runs if s.get("finish") == 1)
                places = sum(1 for s in similar_runs if s.get("finish") <= 3)
                
                if wins >= 1:
                    score += 1.5
                elif places >= 2:
                    score += 1.0
        
        return max(0, min(5, score))
    
    def _calculate_bias_score(self, race: RaceData) -> float:
        """Calculate track bias adjustment (0-5 points)"""
        # This would use historical bias data in production
        # For now, return neutral score
        return 2.5
    
    def _calculate_market_score(self, horse: HorseData, all_horses: List[HorseData]) -> float:
        """Calculate market analysis score (0-15 points)"""
        score = 7.5  # Base
        
        if not horse.current_odds:
            return score
        
        odds = horse.current_odds
        
        # Market support/confidence
        if odds <= 3.0:
            score += 4.0  # Strong market support
        elif odds <= 5.0:
            score += 2.5
        elif odds <= 8.0:
            score += 1.0
        elif odds >= 20.0:
            score -= 2.0  # Market has no confidence
        
        # Compare to field average
        field_odds = [h.current_odds for h in all_horses if h.current_odds]
        if field_odds:
            avg_odds = sum(field_odds) / len(field_odds)
            if odds < avg_odds * 0.5:
                score += 1.5  # Significantly shorter than field average
        
        return max(0, min(15, score))
    
    def calculate_fair_price(self, score: float) -> float:
        """Convert total score to fair betting price"""
        # Score range: 0-100
        # Convert to win probability then to decimal odds
        
        # Normalize score to probability (non-linear)
        if score >= 80:
            win_prob = 0.40  # 40% - $2.50
        elif score >= 70:
            win_prob = 0.30  # 30% - $3.33
        elif score >= 60:
            win_prob = 0.20  # 20% - $5.00
        elif score >= 50:
            win_prob = 0.15  # 15% - $6.67
        elif score >= 40:
            win_prob = 0.10  # 10% - $10.00
        elif score >= 30:
            win_prob = 0.05  # 5% - $20.00
        else:
            win_prob = 0.02  # 2% - $50.00
        
        # Convert probability to decimal odds
        if win_prob > 0:
            fair_price = 1.0 / win_prob
        else:
            fair_price = 100.0
        
        return round(fair_price, 2)
    
    def generate_recommendation(self, score: float, fair_price: float, market_price: Optional[float]) -> tuple:
        """Generate betting recommendation and confidence level"""
        
        if not market_price:
            if score >= 70:
                return "POTENTIAL_BET", 0.7
            elif score >= 60:
                return "WATCH", 0.5
            else:
                return "NO_BET", 0.3
        
        # Calculate value edge
        value_edge = (market_price / fair_price - 1.0) * 100
        
        # Generate recommendation
        if value_edge >= 25 and score >= 60:
            return "STRONG_VALUE_BET", 0.90
        elif value_edge >= 15 and score >= 55:
            return "VALUE_BET", 0.80
        elif value_edge >= 5 and score >= 50:
            return "SMALL_BET", 0.65
        elif score >= 70 and value_edge >= -10:
            return "QUALITY_BET", 0.75
        elif value_edge < -20:
            return "AVOID", 0.20
        else:
            return "NO_BET", 0.40
