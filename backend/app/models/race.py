"""Race data models"""
from pydantic import BaseModel
from typing import Optional, List, Dict, Any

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
