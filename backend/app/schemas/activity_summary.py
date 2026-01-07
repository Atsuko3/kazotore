# backend/app/schemas/activity_summary.py
from pydantic import BaseModel
from uuid import UUID
from typing import List

# 家族メンバー1人分の活動サマリー
class ActivitySummaryMember(BaseModel):
    user_id: UUID
    name: str
    color: str
    point: int

# 個人の活動サマリー
class PersonalActivitySummary(BaseModel):
    user_id: UUID
    point: int

# 家族全体の活動サマリー
class FamilyActivitySummary(BaseModel):
    family_total_point: int               # 家族全体の合計ポイント
    goal: int = 100                       # 家族全体の目標ポイント（デフォルト100）
    members: List[ActivitySummaryMember]  # 家族メンバー一覧（ActivitySummaryMember のリスト）

# APIレスポンスとして返す活動サマリー全体
class ActivitySummaryResponse(BaseModel):
    personal: PersonalActivitySummary
    family: FamilyActivitySummary
    just_achieved: bool # ← 追加
