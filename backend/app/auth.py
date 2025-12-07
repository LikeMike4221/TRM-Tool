from datetime import datetime, timedelta
from typing import Optional
from jose import JWTError, jwt
from passlib.context import CryptContext
from fastapi import HTTPException, status, Depends
from fastapi.security import OAuth2PasswordBearer
import os

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")

SECRET_KEY = os.getenv("SECRET_KEY")
if not SECRET_KEY:
    raise ValueError("SECRET_KEY environment variable must be set")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 7  # 7 days

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def decode_token(token: str) -> dict:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )

def require_subscription(required_tier: str):
    """Dependency to require specific subscription tier"""
    from app.models import User
    
    tier_order = {"free": 0, "basic": 1, "pro": 2, "enterprise": 3}
    
    async def subscription_dependency(token: str = Depends(oauth2_scheme)) -> User:
        from app.database import db
        
        # Decode token
        payload = decode_token(token)
        email = payload.get("sub")
        if not email:
            raise HTTPException(status_code=401, detail="Invalid token")
        
        # Get user
        user_doc = await db.users.find_one({"email": email}, {"_id": 0})
        if not user_doc:
            raise HTTPException(status_code=401, detail="User not found")
        
        from app.models import User
        user = User(**user_doc)
        
        # Check subscription tier
        user_tier = user.subscription_tier
        if user_tier not in tier_order:
            raise HTTPException(status_code=403, detail="Invalid subscription tier")
        
        if tier_order[user_tier] < tier_order[required_tier]:
            raise HTTPException(
                status_code=403,
                detail=f"{required_tier.capitalize()} subscription required. Upgrade to access this feature."
            )
        
        # Check subscription status
        if user.subscription_status != "active":
            raise HTTPException(status_code=403, detail="Subscription is not active")
        
        # Check expiration
        if user.subscription_expires:
            from datetime import datetime
            if user.subscription_expires < datetime.now():
                raise HTTPException(status_code=403, detail="Subscription has expired")
        
        return user
    
    return subscription_dependency
