# backend/app/service/calendar.py
from datetime import date, timedelta
from calendar import monthrange
from sqlalchemy.orm import Session
from app.models.user import User
from app.models.activity import Activity
from app.schemas.calendar import CalendarDay, CalendarUser

def get_calendar_data(
    db: Session,
    family_id: str,
    year: int,
    month: int,
) -> list[CalendarDay]:
    # 1. 取得範囲の計算
    first_day = date(year, month, 1)
    last_day = date(year, month, monthrange(year, month)[1])
    start_date = first_day - timedelta(days=7)
    end_date = last_day + timedelta(days=14)

    # 2. 家族に属するユーザーを取得
    users = db.query(User).filter(User.family_id == family_id).all()
    user_map = {u.id: u for u in users}

    if not user_map:
        return []

    # 3. 期間内の運動記録を取得
    activities = (
        db.query(Activity)
        .filter(
            Activity.user_id.in_(user_map.keys()),
            Activity.date >= start_date,
            Activity.date <= end_date,
        )
        .all()
    )

    # 4. 日付ごとにユーザー情報をマッピング
    activity_map: dict[date, list[CalendarUser]] = {}
    for a in activities:
        user = user_map.get(a.user_id)
        if user:
            activity_map.setdefault(a.date, []).append(
                CalendarUser(
                    user_id=user.id,
                    name=user.name,
                    color=user.color,
                    point=a.point,
                )
            )

    # 5. カレンダーの日付リストを生成
    result = []
    current_date = start_date
    while current_date <= end_date:
        result.append(
            CalendarDay(
                date=current_date,
                users=activity_map.get(current_date, []),
            )
        )
        current_date += timedelta(days=1)

    return result