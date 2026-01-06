# backend/app/router/v1/calendar.py
from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.calendar import CalendarDay
from app.service.calendar import get_calendar_data

# /api/calendar 用のルーター
router = APIRouter()

# テスト用の固定家族ID
FIXED_FAMILY_ID = "2dd6af81-46ff-42c1-a498-f27ed9ce1ea2"

# カレンダー表示用の運動記録を取得するAPI
@router.get("/calendar", response_model=list[CalendarDay])
def get_calendar(
    month: str = Query(..., example="2025-12"),      # 表示する年月
    db: Session = Depends(get_db),                   # DBセッション
):
    try:
        # "YYYY-MM" 形式のバリデーションと分解
        year, month_num = map(int, month.split("-"))
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid month format. Use YYYY-MM")

    return get_calendar_data(
        db=db,
        family_id=FIXED_FAMILY_ID,
        year=year,
        month=month_num,
    )

