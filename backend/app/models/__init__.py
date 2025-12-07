"""Models package - organized by domain"""
from .enums import SubscriptionTier, AnalysisSystem
from .user import UserCreate, UserLogin, User, UserInDB, Token
from .race import HorseData, RaceData
from .analysis import ChapterScore, HorseAnalysis, AnalysisResult, AnalysisRequest
from .subscription import SubscriptionCheckout, SubscriptionInfo

__all__ = [
    # Enums
    "SubscriptionTier",
    "AnalysisSystem",
    # User models
    "UserCreate",
    "UserLogin",
    "User",
    "UserInDB",
    "Token",
    # Race models
    "HorseData",
    "RaceData",
    # Analysis models
    "ChapterScore",
    "HorseAnalysis",
    "AnalysisResult",
    "AnalysisRequest",
    # Subscription models
    "SubscriptionCheckout",
    "SubscriptionInfo",
]
