# backend/app/router/v1/calendar.py

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List
from app.database import get_db
from app.schemas.calendar import CalendarResponse, CalendarDay, CalendarDayUser
from app.models.activity import Activity  # SQLAlchemyのActivityモデルを想定

router = APIRouter()


@router.get("/calendar", response_model=CalendarResponse, tags=["calendar"])
def get_family_calendar(
    family_id: str = Query(..., description="家族ID"),
    month: str = Query(..., description="対象月 YYYY-MM"),
    db: Session = Depends(get_db)
):
    """
    family_id と month に基づき、日付ごとのユーザーごとのポイントを返す
    """

    # DBから対象月のデータを取得
    # Activity.date は date 型、Activity.user_id はユーザーID
    # month は "YYYY-MM" 形式
    activities = (
        db.query(Activity.user_id, Activity.date, func.sum(Activity.point).label("point"))
        .filter(func.strftime("%Y-%m", Activity.date) == month)  # SQLiteの場合
        # PostgreSQLの場合は: func.to_char(Activity.date, 'YYYY-MM') == month
        # TODO: family_id に紐づくユーザーのフィルターを追加
        .group_by(Activity.user_id, Activity.date)
        .all()
    )

    # 日付ごとにまとめる
    days_dict = {}
    for act in activities:
        date_str = act.date.isoformat()
        if date_str not in days_dict:
            days_dict[date_str] = []
        # 目標達成フラグは仮に 5ポイント以上で True とする
        achieved = act.point >= 5
        days_dict[date_str].append(
            CalendarDayUser(user_id=act.user_id, point=act.point, achieved=achieved)
        )

    # CalendarDay リストに変換
    days = [CalendarDay(date=d, users=u) for d, u in sorted(days_dict.items())]

    return CalendarResponse(family_id=family_id, month=month, days=days)
