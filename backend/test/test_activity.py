import pytest
from app.schemas.activity import ActivityCreate
from pydantic import ValidationError

# 正常系　正しいデータでスキーマが作成できるか
def test_activity_schema_validation_success():
    valid_data = {
        "user_id": "user_123",
        "point": 10,
        "date": "2026-01-15"
    }
    activity = ActivityCreate(**valid_data)
    assert activity.user_id == "user_123"
    assert activity.point == 10


# 異常系 型が違う場合に正しくエラーを出すか
def test_activity_schema_validation_error_type():
    with pytest.raises(ValidationError):
        ActivityCreate(
            user_id="user_123", 
            point="たくさん", 
            date="2026-01-15")

# 異常系 pointが欠落している場合に正しくエラーを出すか
def test_activity_schema_validation_error_missing_point():
    with pytest.raises(ValidationError):
        ActivityCreate(
            user_id="user_123",
            date="2026-01-15"
        )    
            