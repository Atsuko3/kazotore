import pytest
from pydantic import ValidationError
from datetime import date

from app.schemas.user import UserCreate, UserOut

# ---UserCreate のテスト---
# 正常系：firebase_uid あり
def test_user_create_schema_success_with_firebase_uid():
    data = {
        "family_id": "family_123",
        "name": "お母さん",
        "color": "#F031FE",
        "birthday": "1990-01-01",
        "firebase_uid": "firebase_uid_123",
    }
    user = UserCreate(**data)
    assert user.family_id == "family_123"
    assert user.firebase_uid == "firebase_uid_123"


# 正常系：firebase_uid なし（家族メンバー想定）
def test_user_create_schema_success_without_firebase_uid():
    data = {
        "family_id": "family_123",
        "name": "お父さん",
        "color": "#31A5FE",
        "birthday": "1988-05-10",
    }
    user = UserCreate(**data)
    assert user.firebase_uid is None


# 異常系：必須項目が欠落している場合
def test_user_create_schema_validation_error_missing_required():
    with pytest.raises(ValidationError):
        UserCreate(
            family_id="family_123",
            color="#31A5FE",
            birthday="1988-05-10",
        )


# 異常系：型が違う場合
def test_user_create_schema_validation_error_type():
    with pytest.raises(ValidationError):
        UserCreate(
            family_id=123,
            name="お父さん",
            color="#31A5FE",
            birthday="1988-05-10",
        )


# ---UserOut のテスト---
def test_user_out_schema_success():
    data = {
        "id": "user_123",
        "family_id": "family_123",
        "name": "お母さん",
        "color": "#F031FE",
        "birthday": date(1990, 1, 1),
        "firebase_uid": "firebase_uid_123",
    }
    user = UserOut(**data)

    assert user.id == "user_123"
    assert user.family_id == "family_123"
    assert user.firebase_uid == "firebase_uid_123"
