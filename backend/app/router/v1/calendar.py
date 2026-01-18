# backend/app/router/v1/calendar.py
from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.calendar import CalendarDay
from app.service.calendar import get_calendar_data
from app.core.auth import get_current_user_uid
from app.service.user import get_user_by_firebase_uid

router = APIRouter()

# カレンダー表示用の運動記録を取得（ログインユーザーの家族単位）
@router.get("/calendar", response_model=list[CalendarDay])
def get_calendar(
    month: str = Query(..., example="2025-12"),
    current_user_uid: str = Depends(get_current_user_uid),
    db: Session = Depends(get_db),
):
    try:
        year, month_num = map(int, month.split("-"))
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid month format. Use YYYY-MM")

    # Firebase uid からユーザーを取得して family_id を特定
    me = get_user_by_firebase_uid(db, current_user_uid)
    if not me:
        raise HTTPException(status_code=404, detail="User not found")

    # 同じ family_id を持つ家族全員のカレンダーデータを返す
    return get_calendar_data(
        db=db,
        family_id=me.family_id,
        year=year,
        month=month_num,
    )
