"""Subscription-related models"""
from pydantic import BaseModel
from typing import Optional, List, Dict
from datetime import datetime
from .enums import SubscriptionTier

class SubscriptionCheckout(BaseModel):
    tier: SubscriptionTier
    interval: str = "month"

class SubscriptionInfo(BaseModel):
    tier: SubscriptionTier
    status: str
    expires: Optional[datetime] = None
    features: List[str]
    limits: Dict[str, int]
