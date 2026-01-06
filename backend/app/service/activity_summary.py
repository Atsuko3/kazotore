from uuid import UUID
from typing import List, Dict

from sqlalchemy.orm import Session

from app.schemas.activity_summary import (
    ActivitySummaryResponse,
    PersonalActivitySummary,
    FamilyActivitySummary,
    ActivitySummaryMember,
)

# TODO: 後で users / activities / families model を import
# from app.models.user import User
# from app.models.activity import Activity
# from app.models.family import Family


FAMILY_GOAL_POINT = 100


def get_activity_summary(
    db: Session,
    current_user_uid: str,
) -> ActivitySummaryResponse:
    """
    UI-004 家族ポイント集計サービス

    仕様:
    - families.created_at 以降の activity を集計
    - 1日1人1回までの activity を対象
    - 家族合算は最大 100pt
    - members.point は family 合算に使われた分のみ
    - 100pt 達成時、families.created_at を更新（ここでは未実装）
    """

    # ------------------------------------------------------------------
    # 1. current_user_uid から family_id を取得（今は仮）
    # ------------------------------------------------------------------
    # TODO: users テーブルから取得
    # user = db.query(User).filter(User.firebase_uid == current_user_uid).first()
    # family_id = user.family_id

    family_id = UUID("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa")  # 仮

    # ------------------------------------------------------------------
    # 2. family の基準日（created_at）を取得（今は仮）
    # ------------------------------------------------------------------
    # family = db.query(Family).filter(Family.id == family_id).first()
    # base_date = family.created_at

    # 仮の基準日
    base_date = None

    # ------------------------------------------------------------------
    # 3. activities を取得（今はダミー）
    # ------------------------------------------------------------------
    # TODO: 実装例
    #
    # activities = (
    #     db.query(Activity)
    #     .filter(
    #         Activity.family_id == family_id,
    #         Activity.created_at >= base_date,
    #     )
    #     .all()
    # )

    # ダミーデータ（user_id, name, color, point）
    raw_points = [
        {
            "user_id": UUID("11111111-1111-1111-1111-111111111111"),
            "name": "Alice",
            "color": "#FF6B6B",
            "point": 40,
        },
        {
            "user_id": UUID("22222222-2222-2222-2222-222222222222"),
            "name": "Bob",
            "color": "#4D96FF",
            "point": 35,
        },
        {
            "user_id": UUID("33333333-3333-3333-3333-333333333333"),
            "name": "Carol",
            "color": "#6BCB77",
            "point": 25,
        },
    ]

    # ------------------------------------------------------------------
    # 4. family 合算 100pt までに制限
    # ------------------------------------------------------------------
    members: List[ActivitySummaryMember] = []
    family_total = 0

    for data in raw_points:
        if family_total >= FAMILY_GOAL_POINT:
            break

        available = FAMILY_GOAL_POINT - family_total
        used_point = min(data["point"], available)

        members.append(
            ActivitySummaryMember(
                user_id=data["user_id"],
                name=data["name"],
                color=data["color"],
                point=used_point,
            )
        )

        family_total += used_point

    # ------------------------------------------------------------------
    # 5. personal（current user の分）
    # ------------------------------------------------------------------
    # TODO: current_user_uid → user_id に変換
    current_user_id = members[0].user_id  # 仮で先頭

    personal_point = 0
    for m in members:
        if m.user_id == current_user_id:
            personal_point = m.point
            break

    personal = PersonalActivitySummary(
        user_id=current_user_id,
        point=personal_point,
    )

    family = FamilyActivitySummary(
        family_total_point=family_total,
        members=members,
    )

    return ActivitySummaryResponse(
        personal=personal,
        family=family,
    )
