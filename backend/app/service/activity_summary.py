# backend/app/service/activity_summary.py
from uuid import UUID
from datetime import date, datetime
from typing import List, Dict
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.models.user import User
from app.models.family import Family
from app.models.activity import Activity
from app.service.user import get_user_by_firebase_uid

from app.schemas.activity_summary import (
    ActivitySummaryResponse,
    PersonalActivitySummary,
    FamilyActivitySummary,
    ActivitySummaryMember,
)

FAMILY_GOAL_POINT = 100

def get_activity_summary(
    db: Session,
    current_user_uid: str,
) -> ActivitySummaryResponse:
    """
    Activity Summary API（本番ロジック）
    """

    # ---------------------------------------------------------
    # 1. Firebase UID → DB の user を取得
    # ---------------------------------------------------------
    user = get_user_by_firebase_uid(db, current_user_uid)

    if not user:
        raise ValueError("指定されたユーザーが DB に存在しません。")

    family_id = user.family_id  

    # ---------------------------------------------------------
    # 2. family を取得
    # ---------------------------------------------------------
    family = db.query(Family).filter(Family.id == family_id).first()
    if not family:
        raise ValueError("Family not found")

    base_date = family.last_reset_at.date()

    # ---------------------------------------------------------
    # 3. family の全ユーザーを取得
    # ---------------------------------------------------------
    users = db.query(User).filter(User.family_id == family_id).all()
    user_map = {u.id: u for u in users}

    if not user_map:
        return ActivitySummaryResponse(
            personal=PersonalActivitySummary(user_id=user.id, point=0),
            family=FamilyActivitySummary(family_total_point=0, members=[]),
            just_achieved=False,
        )

    # ---------------------------------------------------------
    # 4. activities を取得（1日1人1回 → 最大ポイント）
    # ---------------------------------------------------------
    activities = (
        db.query(
            Activity.user_id,
            Activity.date,
            func.max(Activity.point).label("point")
        )
        .filter(
            Activity.user_id.in_(user_map.keys()),
            Activity.date >= base_date,
        )
        .group_by(Activity.user_id, Activity.date)
        .all()
    )

    # ---------------------------------------------------------
    # 5. ユーザーごとに合計ポイントを集計
    # ---------------------------------------------------------
    raw_points: Dict[str, int] = {}

    for a in activities:
        raw_points.setdefault(a.user_id, 0)
        raw_points[a.user_id] += a.point

    # ---------------------------------------------------------
    # 6. family 合算 100pt までに制限
    # ---------------------------------------------------------
    members: List[ActivitySummaryMember] = []
    family_total = 0

    for u in users:
        point = raw_points.get(u.id, 0)
        if family_total >= FAMILY_GOAL_POINT:
            break

        available = FAMILY_GOAL_POINT - family_total
        used_point = min(point, available)

        members.append(
            ActivitySummaryMember(
                user_id=u.id,
                name=u.name,
                color=u.color,
                point=used_point,
            )
        )

        family_total += used_point

    # ---------------------------------------------------------
    # 7. 100pt 達成した瞬間かどうか判定
    # ---------------------------------------------------------
    today = date.today()
    just_achieved = False

    if family_total >= FAMILY_GOAL_POINT:
        if family.last_reset_at.date() != today:
            family.last_reset_at = datetime.now()
            db.commit()
            just_achieved = True

    # ---------------------------------------------------------
    # 8. personal（current user の分）
    # ---------------------------------------------------------
    personal_point = next((m.point for m in members if m.user_id == user.id), 0)

    personal = PersonalActivitySummary(
        user_id=user.id,
        point=personal_point,
    )

    family_summary = FamilyActivitySummary(
        family_total_point=family_total,
        members=members,
    )

    return ActivitySummaryResponse(
        personal=personal,
        family=family_summary,
        just_achieved=just_achieved,
    )
