from fastapi import APIRouter

# 運動メニューAPI
from app.router.v1.activity_menu import router as activity_menu_router

router = APIRouter()
router.include_router(activity_menu_router, tags=["activity-menus"])
