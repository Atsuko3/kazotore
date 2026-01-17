# backend/test/test_activity_summary.py
import pytest
from uuid import uuid4
from pydantic import ValidationError
from app.schemas.activity_summary import ActivitySummaryResponse

# ================================
# スキーマのバリデーションテスト
# ================================

# 正常系: 正しいデータでサマリーレスポンスが作成できるか
def test_activity_summary_schema_validation_success():
    user_id = uuid4()
    valid_data = {
        "personal": {
            "user_id": user_id,
            "point": 30
        },
        "family": {
            "family_total_point": 150,
            "goal": 200,
            "members": [
                {
                    "user_id": user_id,
                    "name": "テストユーザー",
                    "color": "#FF0000",
                    "point": 30
                }
            ]
        },
        "just_achieved": False
    }
    
    summary = ActivitySummaryResponse(**valid_data)
    assert summary.personal.point == 30
    assert summary.family.family_total_point == 150
    assert summary.just_achieved is False

# 異常系: 型が違う場合に正しくエラーを出すか
def test_activity_summary_schema_validation_error_type():
    with pytest.raises(ValidationError):
        ActivitySummaryResponse(
            personal={
                "user_id": uuid4(),
                "point": "たくさん"  # int型に文字列を入れる
            },
            family={
                "family_total_point": 150,
                "members": []
            },
            just_achieved=False
        )

# 異常系: 必須項目が欠落している場合に正しくエラーを出すか
def test_activity_summary_schema_validation_error_missing_field():
    with pytest.raises(ValidationError):
        # family フィールドが丸ごと欠落
        ActivitySummaryResponse(
            personal={
                "user_id": uuid4(),
                "point": 30
            },
            just_achieved=True
        )