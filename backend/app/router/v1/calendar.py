# backend/app/router/v1/calendar.py

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.calendar import CalendarDay
from app.service.calendar import get_calendar_data

# /api/calendar 用のルーター
router = APIRouter(prefix="/api/calendar", tags=["calendar"])


# カレンダー表示用の運動記録を取得するAPI
@router.get("", response_model=list[CalendarDay])
def get_calendar(
    family_id: str = Query(...),                     # 家族ID
    month: str = Query(..., example="2025-12"),      # 表示する年月
    db: Session = Depends(get_db),                   # DBセッション
):
    # "2025-12" → year=2025, month=12 に分解
    year, month_num = map(int, month.split("-"))

    # サービス層に処理を委譲
    return get_calendar_data(
        db=db,
        family_id=family_id,
        year=year,
        month=month_num,
    )

