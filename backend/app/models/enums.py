"""Enum definitions"""
from enum import Enum

class SubscriptionTier(str, Enum):
    FREE = "free"
    BASIC = "basic"
    PRO = "pro"
    ENTERPRISE = "enterprise"

class AnalysisSystem(str, Enum):
    CFS = "cfs"
    PRS = "prs"
    HYBRID = "hybrid"
