# backend/app/schemas/calendar.py

from pydantic import BaseModel
from typing import List
from datetime import date

# カレンダーに表示する「1ユーザー分」の情報
class CalendarUser(BaseModel):
    user_id: str
    name: str
    color: str
    point: int

# カレンダーに表示する「1日分」の情報
class CalendarDay(BaseModel):
    date: date                    # 日付（YYYY-MM-DD）
    users: List[CalendarUser]     # その日に運動したユーザー一覧
