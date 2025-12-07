"""
7-Day Free Trial Management System
For promoting to corporate clients
"""
from datetime import datetime, timedelta
from typing import Optional
import logging

logger = logging.getLogger(__name__)

class TrialManager:
    """Manage promotional free trials for corporate clients"""
    
    @staticmethod
    def grant_trial(user_doc: dict, duration_days: int = 7) -> dict:
        """
        Grant a free trial to a user
        
        Args:
            user_doc: User document from database
            duration_days: Trial duration (default 7 days)
        
        Returns:
            Updated user document with trial access
        """
        trial_end = datetime.now() + timedelta(days=duration_days)
        
        updates = {
            "subscription_tier": "pro",  # Grant Pro access during trial
            "subscription_status": "trial",
            "subscription_expires": trial_end.isoformat(),
            "trial_granted_at": datetime.now().isoformat(),
            "trial_duration_days": duration_days,
            "stripe_customer_id": None  # No payment required for trial
        }
        
        logger.info(f"Trial granted to {user_doc.get('email')} until {trial_end}")
        return updates
    
    @staticmethod
    def check_trial_status(user_doc: dict) -> tuple[bool, Optional[str]]:
        """
        Check if user's trial is still active
        
        Returns:
            (is_active, message)
        """
        if user_doc.get("subscription_status") != "trial":
            return False, "No active trial"
        
        expires = user_doc.get("subscription_expires")
        if not expires:
            return False, "Trial expiration not set"
        
        try:
            expiry_date = datetime.fromisoformat(expires)
            if datetime.now() > expiry_date:
                return False, "Trial expired"
            
            days_left = (expiry_date - datetime.now()).days
            return True, f"{days_left} days remaining"
        
        except Exception as e:
            logger.error(f"Error checking trial: {e}")
            return False, "Error checking trial status"
    
    @staticmethod
    def convert_trial_to_paid(user_doc: dict, tier: str = "pro") -> dict:
        """
        Convert trial user to paid subscription
        
        Returns:
            Updates to apply to user document
        """
        updates = {
            "subscription_tier": tier,
            "subscription_status": "active",
            "subscription_expires": None,  # Will be set by Stripe
            "trial_converted_at": datetime.now().isoformat()
        }
        
        logger.info(f"Trial converted to {tier} for {user_doc.get('email')}")
        return updates
    
    @staticmethod
    def expire_trial(user_doc: dict) -> dict:
        """
        Expire trial and downgrade to free tier
        
        Returns:
            Updates to apply to user document
        """
        updates = {
            "subscription_tier": "free",
            "subscription_status": "active",
            "subscription_expires": None,
            "trial_expired_at": datetime.now().isoformat()
        }
        
        logger.info(f"Trial expired for {user_doc.get('email')}, downgraded to free")
        return updates

# Singleton instance
trial_manager = TrialManager()
