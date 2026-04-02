from fastapi import APIRouter
from src.api.v1.endpoints import auth, items, claims, notifications

api_router = APIRouter()
api_router.include_router(auth.router)
api_router.include_router(items.router)
api_router.include_router(claims.router)
api_router.include_router(notifications.router)
