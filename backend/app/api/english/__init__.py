from fastapi import APIRouter
from app.api.english.reading.router import router as reading_router

api_router = APIRouter()
api_router.include_router(reading_router, prefix="/reading")
