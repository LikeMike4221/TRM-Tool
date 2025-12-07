"""Analysis-related models"""
from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, List
from datetime import datetime
from .enums import AnalysisSystem
from .race import RaceData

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
    value_rating: str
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
    system: AnalysisSystem = AnalysisSystem.CFS
