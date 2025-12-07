"""Performance Rating System (PRS) for Horse Racing Analysis"""
from typing import Dict, List, Optional
from app.models import HorseData, RaceData, ChapterScore

class PRSSystem:
    """
    Performance Rating System - Professional handicapping based on performance ratings
    Focuses on adjusted ratings, class assessments, and performance trends
    """
    
    def __init__(self):
        self.base_ratings = self._load_base_ratings()
        self.class_pars = self._load_class_pars()
    
    def _load_base_ratings(self) -> Dict:
        """Load base performance ratings by class"""
        return {
            "Group 1": 120,
            "Group 2": 115,
            "Group 3": 110,
            "Listed": 105,
            "Open": 100,
            "BM100": 100,
            "BM90": 90,
            "BM88": 88,
            "BM84": 84,
            "BM80": 80,
            "BM78": 78,
            "BM72": 72,
            "BM70": 70,
            "BM64": 64,
            "BM58": 58,
            "Maiden": 50
        }
    
    def _load_class_pars(self) -> Dict:
        """Load class par times and ratings"""
        return {
            "1000": {"Good": 57.0, "Soft": 57.5, "Heavy": 58.5},
            "1200": {"Good": 69.5, "Soft": 70.0, "Heavy": 71.0},
            "1400": {"Good": 82.0, "Soft": 82.8, "Heavy": 84.0},
            "1600": {"Good": 94.5, "Soft": 95.5, "Heavy": 97.0},
            "2000": {"Good": 120.0, "Soft": 121.5, "Heavy": 123.5},
            "2400": {"Good": 147.0, "Soft": 148.5, "Heavy": 151.0}
        }
    
    def analyze_horse(self, horse: HorseData, race: RaceData, all_horses: List[HorseData]) -> ChapterScore:
        """
        Analyze horse using PRS methodology
        Returns ChapterScore with PRS-specific scoring
        """
        scores = ChapterScore()
        
        # PRS Component 1: Base Performance Rating (0-25 points)
        scores.form = self._calculate_performance_rating(horse, race)
        
        # PRS Component 2: Weight-Adjusted Rating (0-15 points)
        scores.weight = self._calculate_weight_adjustment(horse, race, all_horses)
        
        # PRS Component 3: Class Assessment (0-20 points)
        scores.jockey_trainer = self._calculate_class_rating(horse, race)
        
        # PRS Component 4: Trend Analysis (0-15 points)
        scores.track_conditions = self._calculate_trend_rating(horse)
        
        # PRS Component 5: Distance Suitability (0-10 points)
        scores.barriers_maps = self._calculate_distance_rating(horse, race)
        
        # PRS Component 6: Track/Condition Rating (0-10 points)
        scores.patterns = self._calculate_surface_rating(horse, race)
        
        # PRS Component 7: Market Confidence (0-5 points)
        scores.market = self._calculate_market_confidence(horse, all_horses)
        
        # Calculate total (out of 100)
        scores.total = (
            scores.form +
            scores.weight +
            scores.jockey_trainer +
            scores.track_conditions +
            scores.barriers_maps +
            scores.patterns +
            scores.market
        )
        
        return scores
    
    def _calculate_performance_rating(self, horse: HorseData, race: RaceData) -> float:
        """Calculate base performance rating (0-25 points)"""
        rating = 12.5  # Base
        
        if not horse.last_starts or len(horse.last_starts) == 0:
            return 8.0  # Minimal for unknowns
        
        recent_starts = horse.last_starts[:3]
        
        # Analyze last start quality
        if recent_starts:
            last_start = recent_starts[0]
            finish = last_start.get("finish", 10)
            last_class = last_start.get("class", "Maiden")
            
            # Position rating
            if finish == 1:
                rating += 8.0
            elif finish == 2:
                rating += 6.0
            elif finish == 3:
                rating += 4.0
            elif finish <= 5:
                rating += 2.0
            else:
                rating -= 1.0
            
            # Class comparison
            current_rating = self.base_ratings.get(race.race_class, 70)
            last_rating = self.base_ratings.get(last_class, 70)
            
            if last_rating >= current_rating + 10:
                rating += 4.5  # Dropping in class
            elif last_rating >= current_rating:
                rating += 2.0  # Similar class
            elif last_rating < current_rating - 10:
                rating -= 2.0  # Rising in class
        
        return max(0, min(25, rating))
    
    def _calculate_weight_adjustment(self, horse: HorseData, race: RaceData, all_horses: List[HorseData]) -> float:
        """Calculate weight-adjusted rating (0-15 points)"""
        score = 7.5  # Base
        
        # Weight per length calculation
        # Generally: 1kg = 1-2 lengths over 1600m
        avg_weight = sum(h.weight for h in all_horses) / len(all_horses)
        weight_diff = horse.weight - avg_weight
        
        # Distance factor (weight matters more in staying races)
        if race.distance >= 2000:
            weight_factor = 1.5
        elif race.distance >= 1600:
            weight_factor = 1.2
        else:
            weight_factor = 1.0
        
        # Adjust score based on weight advantage/disadvantage
        adjustment = -(weight_diff * weight_factor * 0.5)
        score += adjustment
        
        # Bonus for light weights in sprints
        if race.distance <= 1200 and horse.weight < 54.0:
            score += 1.5
        
        return max(0, min(15, score))
    
    def _calculate_class_rating(self, horse: HorseData, race: RaceData) -> float:
        """Calculate class rating (0-20 points)"""
        score = 10.0  # Base
        
        # Career statistics
        wins = horse.career_stats.get("wins", 0)
        starts = horse.career_stats.get("starts", 1)
        
        if starts == 0:
            return 5.0
        
        # Win strike rate
        strike_rate = wins / starts
        if strike_rate >= 0.30:
            score += 6.0  # 30%+ strike rate
        elif strike_rate >= 0.20:
            score += 4.0  # 20-30%
        elif strike_rate >= 0.15:
            score += 2.5  # 15-20%
        elif strike_rate >= 0.10:
            score += 1.0  # 10-15%
        
        # Prize money (career earnings)
        earnings = horse.career_stats.get("earnings", 0)
        if earnings > 1000000:
            score += 4.0  # Million dollar earner
        elif earnings > 500000:
            score += 3.0
        elif earnings > 250000:
            score += 2.0
        elif earnings > 100000:
            score += 1.0
        
        return max(0, min(20, score))
    
    def _calculate_trend_rating(self, horse: HorseData) -> float:
        """Calculate performance trend (0-15 points)"""
        score = 7.5  # Base
        
        if not horse.last_starts or len(horse.last_starts) < 2:
            return score
        
        recent_starts = horse.last_starts[:4]
        finishes = [s.get("finish", 10) for s in recent_starts]
        
        # Improving trend
        if len(finishes) >= 3:
            if finishes[0] < finishes[1] < finishes[2]:
                score += 5.0  # Strong improvement
            elif finishes[0] < finishes[1]:
                score += 3.0  # Some improvement
            elif finishes[0] == finishes[1] and finishes[0] <= 3:
                score += 2.0  # Consistent at top level
        
        # Recent win bonus
        if finishes[0] == 1:
            score += 2.5
        
        return max(0, min(15, score))
    
    def _calculate_distance_rating(self, horse: HorseData, race: RaceData) -> float:
        """Calculate distance suitability (0-10 points)"""
        score = 5.0  # Base
        
        if not horse.last_starts:
            return score
        
        # Check performances at similar distances
        similar_distance_runs = [
            s for s in horse.last_starts
            if abs(s.get("distance", 0) - race.distance) <= 200
        ]
        
        if similar_distance_runs:
            wins = sum(1 for s in similar_distance_runs if s.get("finish") == 1)
            places = sum(1 for s in similar_distance_runs if s.get("finish") <= 3)
            
            if wins >= 2:
                score += 3.5  # Proven at distance
            elif wins >= 1:
                score += 2.5
            elif places >= 2:
                score += 1.5
        
        # Distance range suitability
        if horse.last_starts:
            distances = [s.get("distance", race.distance) for s in horse.last_starts[:5]]
            avg_distance = sum(distances) / len(distances)
            
            if abs(avg_distance - race.distance) <= 100:
                score += 1.5  # Ideal distance range
        
        return max(0, min(10, score))
    
    def _calculate_surface_rating(self, horse: HorseData, race: RaceData) -> float:
        """Calculate track/surface rating (0-10 points)"""
        score = 5.0  # Base
        
        if not horse.last_starts:
            return score
        
        # Track experience
        track_runs = [
            s for s in horse.last_starts
            if s.get("track", "").lower() == race.track.lower()
        ]
        
        if track_runs:
            wins = sum(1 for s in track_runs if s.get("finish") == 1)
            places = sum(1 for s in track_runs if s.get("finish") <= 3)
            
            if wins >= 1:
                score += 2.5  # Won at track
            elif places >= 2:
                score += 1.5  # Placed at track
        
        # Condition suitability
        condition = race.track_condition.lower()
        condition_type = "Good" if "good" in condition else "Soft" if "soft" in condition else "Heavy"
        
        condition_runs = [
            s for s in horse.last_starts
            if condition_type.lower() in s.get("condition", "").lower()
        ]
        
        if condition_runs:
            avg_finish = sum(s.get("finish", 10) for s in condition_runs) / len(condition_runs)
            if avg_finish <= 3.0:
                score += 2.5
            elif avg_finish <= 5.0:
                score += 1.0
        
        return max(0, min(10, score))
    
    def _calculate_market_confidence(self, horse: HorseData, all_horses: List[HorseData]) -> float:
        """Calculate market confidence (0-5 points)"""
        score = 2.5  # Base
        
        if not horse.current_odds:
            return score
        
        odds = horse.current_odds
        
        # Market support
        if odds <= 3.0:
            score += 2.5  # Strong favorite
        elif odds <= 5.0:
            score += 1.5  # Second/third favorite
        elif odds <= 10.0:
            score += 0.5  # Mid-range
        
        return max(0, min(5, score))
    
    def calculate_fair_price(self, score: float) -> float:
        """Convert PRS score to fair betting price"""
        # PRS uses tighter probability mapping
        if score >= 85:
            win_prob = 0.45  # $2.22
        elif score >= 75:
            win_prob = 0.35  # $2.86
        elif score >= 65:
            win_prob = 0.25  # $4.00
        elif score >= 55:
            win_prob = 0.18  # $5.56
        elif score >= 45:
            win_prob = 0.12  # $8.33
        elif score >= 35:
            win_prob = 0.08  # $12.50
        else:
            win_prob = 0.04  # $25.00
        
        if win_prob > 0:
            fair_price = 1.0 / win_prob
        else:
            fair_price = 100.0
        
        return round(fair_price, 2)
    
    def generate_recommendation(self, score: float, fair_price: float, market_price: Optional[float]) -> tuple:
        """Generate betting recommendation based on PRS analysis"""
        
        if not market_price:
            if score >= 75:
                return "STRONG_POTENTIAL", 0.80
            elif score >= 65:
                return "POTENTIAL_BET", 0.70
            else:
                return "WATCH", 0.50
        
        # Value edge calculation
        value_edge = (market_price / fair_price - 1.0) * 100
        
        # PRS-specific recommendations
        if value_edge >= 30 and score >= 65:
            return "STRONG_VALUE_BET", 0.92
        elif value_edge >= 20 and score >= 60:
            return "VALUE_BET", 0.85
        elif value_edge >= 10 and score >= 55:
            return "SMALL_BET", 0.70
        elif score >= 75 and value_edge >= -5:
            return "QUALITY_BET", 0.80
        elif value_edge < -25:
            return "AVOID", 0.25
        else:
            return "NO_BET", 0.45
