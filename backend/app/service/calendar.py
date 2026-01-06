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

    # 当月の開始日
    first_day = date(year, month, 1)

    # 当月の最終日
    last_day = date(year, month, monthrange(year, month)[1])

    # 表示用に前月末7日分を含める
    start_date = first_day - timedelta(days=7)

    # 表示用に翌月初14日分を含める
    end_date = last_day + timedelta(days=14)

    # 家族に属するユーザーを取得
    users = (
        db.query(User)
        .filter(User.family_id == family_id)
        .all()
    )

    # user_id をキーにしたユーザー辞書
    user_map = {u.id: u for u in users}

    # 表示範囲内の運動記録をすべて取得
    activities = (
        db.query(Activity)
        .filter(
            Activity.user_id.in_(user_map.keys()),
            Activity.date >= start_date,
            Activity.date <= end_date,
        )
        .all()
    )

    # 日付ごとにユーザー情報をまとめる
    activity_map: dict[date, list[CalendarUser]] = {}

    for a in activities:
        user = user_map[a.user_id]
        activity_map.setdefault(a.date, []).append(
            CalendarUser(
                user_id=user.id,
                name=user.name,
                color=user.color,
                point=a.point,
            )
        )

    # 表示範囲すべての日付を生成
    result: list[CalendarDay] = []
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
