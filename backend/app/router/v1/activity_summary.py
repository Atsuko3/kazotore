# backend/app/router/v1/activity_summary.py

from fastapi import APIRouter

router = APIRouter()

@router.get("/activity-summary")
def get_activity_summary():
    return {
        "family_total": 40,
        "members": [
            {
                "user_id": "dummy",
                "name": "テスト",
                "point": 20,
                "color": "#FF0000"
            }
        ]
    }
