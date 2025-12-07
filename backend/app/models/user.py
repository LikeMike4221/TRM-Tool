"""User-related models"""
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import Optional
from datetime import datetime
from .enums import SubscriptionTier, AnalysisSystem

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
    preferred_system: AnalysisSystem = AnalysisSystem.CFS
    created_at: datetime = Field(default_factory=lambda: datetime.now())

class UserInDB(User):
    hashed_password: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: User
