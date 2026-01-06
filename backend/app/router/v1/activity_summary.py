# backend/app/router/v1/activity_summary.py
from fastapi import APIRouter, Depends
from uuid import UUID

from app.schemas.activity_summary import (
    ActivitySummaryResponse,
    PersonalActivitySummary,
    FamilyActivitySummary,
    ActivitySummaryMember,
)

# auth は今は使わないが、後で差し替えやすくするため Depends は残す
from app.core.auth import get_current_user


router = APIRouter()


@router.get("/activity-summary",response_model=ActivitySummaryResponse,)
def get_activity_summary(
    current_user=Depends(get_current_user),
):
    """
    UI-004 用ダミーAPI
    NOTE:
    - family_id は仮固定
    - 集計ロジックは service 層で実装予定
    """

    # ダミー user_id
    user_a = UUID("11111111-1111-1111-1111-111111111111")
    user_b = UUID("22222222-2222-2222-2222-222222222222")
    user_c = UUID("33333333-3333-3333-3333-333333333333")

    members = [
        ActivitySummaryMember(
            user_id=user_a,
            name="Alice",
            color="#FF6B6B",
            point=40,
        ),
        ActivitySummaryMember(
            user_id=user_b,
            name="Bob",
            color="#4D96FF",
            point=35,
        ),
        ActivitySummaryMember(
            user_id=user_c,
            name="Carol",
            color="#6BCB77",
            point=25,
        ),
    ]

    family = FamilyActivitySummary(
        family_total_point=100,
        members=members,
    )

    personal = PersonalActivitySummary(
        user_id=user_a,
        point=40,
    )

    return ActivitySummaryResponse(
        personal=personal,
        family=family,
    )
