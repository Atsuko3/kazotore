import pytest
from pydantic import ValidationError

from app.schemas.activity_menu import ActivityMenuItem, ActivityMenuGroup

# ---ActivityMenuItemのテスト---
# 正常系：正しいデータでスキーマが作成できる
def test_activity_menu_item_success():
    data = {
        "id": 1,
        "name": "スクワット",
        "description": "10回×2セット",
    }
    item = ActivityMenuItem(**data)
    assert item.id == 1
    assert item.name == "スクワット"
    assert item.description == "10回×2セット"

# 正常系：Optional な description を省略できる
def test_activity_menu_item_success_description_optional():
    data = {
        "id": 2,
        "name": "腕立て伏せ",
        # descriptionなし
    }
    item = ActivityMenuItem(**data)
    assert item.id == 2
    assert item.name == "腕立て伏せ"
    assert item.description is None

# 異常系：型が不正な場合は ValidationError になる
def test_activity_menu_item_validation_error_type():
    # idがintに変換できない
    with pytest.raises(ValidationError):
        ActivityMenuItem(id="abc", name="スクワット")

# 異常系：必須項目が欠けている場合は ValidationError
def test_activity_menu_item_validation_error_missing_required():
    # nameが必須
    with pytest.raises(ValidationError):
        ActivityMenuItem(id=1)

# ---ActivityMenuGroupのテスト---
# 正常系：正しいデータでスキーマが作成できる
def test_activity_menu_group_success():
    data = {
        "point": 3,
        "menus": [
            {"id": 1, "name": "スクワット", "description": "10回"},
            {"id": 2, "name": "腕立て伏せ"},  # description省略OK
        ],
    }
    group = ActivityMenuGroup(**data)
    assert group.point == 3
    assert len(group.menus) == 2
    assert group.menus[0].id == 1
    assert group.menus[1].description is None

# 異常系：menus が list 以外の場合は ValidationError になる
def test_activity_menu_group_validation_error_menus_not_list():
    with pytest.raises(ValidationError):
        ActivityMenuGroup(point=3, menus="not a list")

# 異常系：menus の中身（ActivityMenuItem）が不正な場合は ValidationError になる
def test_activity_menu_group_validation_error_menu_item_invalid():
    # menusの中身のidが不正
    with pytest.raises(ValidationError):
        ActivityMenuGroup(
            point=3,
            menus=[{"id": "x", "name": "スクワット"}],
        )

# 異常系：必須項目（point）が欠けている場合は ValidationError になる
def test_activity_menu_group_validation_error_missing_required():
    with pytest.raises(ValidationError):
        ActivityMenuGroup(menus=[])  # pointがない
