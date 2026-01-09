from fastapi import APIRouter, Depends

from app.router.v1.activity_menu import router as activity_menu_router
from app.router.v1.activity import router as activity_router
from app.router.v1.calendar import router as calendar_router
from app.router.v1.family import router as family_router
from app.router.v1.user import router as user_router
from app.router.v1.activity_summary import router as activity_summary_router
from app.router.v1.ai_message import router as ai_message_router

router = APIRouter()

router.include_router(activity_menu_router, tags=["activity-menus"])
router.include_router(activity_router, tags=["activities"])
router.include_router(calendar_router, tags=["calendar"])
router.include_router(family_router, tags=["families"])
router.include_router(user_router, tags=["users"])
router.include_router(activity_summary_router, tags=["activity-summary"])
router.include_router(ai_message_router, tags=["ai-messages"])

