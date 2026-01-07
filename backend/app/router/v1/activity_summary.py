# backend/app/router/v1/activity_summary.py
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.service.activity_summary import get_activity_summary
from app.core.auth import get_current_user_uid

router = APIRouter()

@router.get("/activity-summary")
def activity_summary(
    current_user_uid: str = Depends(get_current_user_uid),
    db: Session = Depends(get_db),
):
    try:
        return get_activity_summary(db=db, current_user_uid=current_user_uid)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

