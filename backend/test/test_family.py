import pytest
from pydantic import ValidationError
from datetime import datetime

from app.schemas.family import FamilyCreate, FamilyOut


# ---FamilyCreate のテスト---
# 正常系：name を指定した場合
def test_family_create_schema_success_with_name():
    data = {
        "name": "たなか家"
    }
    family = FamilyCreate(**data)
    assert family.name == "たなか家"


# 正常系：name を省略した場合（null OK）
def test_family_create_schema_success_without_name():
    family = FamilyCreate()
    assert family.name is None


# 正常系：name に None を明示的に渡した場合
def test_family_create_schema_success_name_is_none():
    family = FamilyCreate(name=None)
    assert family.name is None


# 異常系：name の型が違う場合
def test_family_create_schema_validation_error_type():
    with pytest.raises(ValidationError):
        FamilyCreate(name=123)



# ---FamilyOut のテスト---
# 正常系：FamilyOut が正しく生成できるか
def test_family_out_schema_success():
    data = {
        "id": "family_123",
        "name": "たなか家",
        "last_reset_at": datetime(2026, 1, 15, 0, 0, 0),
    }
    family = FamilyOut(**data)

    assert family.id == "family_123"
    assert family.name == "たなか家"
    assert isinstance(family.last_reset_at, datetime)
