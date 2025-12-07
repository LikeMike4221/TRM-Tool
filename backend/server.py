from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
from pathlib import Path
from app.database import client

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create the main app
app = FastAPI(
    title="Racing Mail Analytics API",
    description="Professional horse racing analytics using 26-Chapter and PRS systems",
    version="1.0.0"
)

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Import routes
from app.routes import router as analysis_router

# Root endpoint
@api_router.get("/")
async def root():
    return {
        "message": "Racing Mail Analytics API",
        "version": "1.0.0",
        "systems": ["CFS (Comprehensive Form System)", "PRS (Performance Rating System)", "Hybrid"],
        "status": "operational"
    }

# Health check
@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "service": "racing-analytics"}

# Include analysis routes
api_router.include_router(analysis_router)

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()