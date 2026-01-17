# backend/test/test_calendar.py
import pytest
from datetime import date
from pydantic import ValidationError
from app.schemas.calendar import CalendarDay, CalendarUser

# 正常系: 正しいデータで作成できるか
def test_calendar_schema_success():
    valid_user = {
        "user_id": "user_123",
        "name": "テストユーザー",
        "color": "#FF0000",
        "point": 10
    }
    valid_day = {
        "date": "2026-01-15",
        "users": [valid_user]
    }
    calendar_day = CalendarDay(**valid_day)
    assert calendar_day.date == date(2026, 1, 15)

# 異常系: 型が違う場合にエラーを出すか
def test_calendar_schema_error():
    with pytest.raises(ValidationError):
        CalendarDay(date="invalid-date", users=[])