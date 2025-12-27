# backend/app/schemas/calendar.py

from typing import List
from pydantic import BaseModel


# 1人の日付ごとの運動記録（ユーザー情報＋ポイント＋目標達成フラグ）
class CalendarDayUser(BaseModel):
    user_id: str
    point: int
    achieved: bool  # 目標達成フラグ


# 1日分のカレンダー情報（日付ごとに複数ユーザーの記録を保持）
class CalendarDay(BaseModel):
    date: str  # YYYY-MM-DD
    users: List[CalendarDayUser]


# カレンダーAPIのレスポンス全体
class CalendarResponse(BaseModel):
    family_id: str  # 家族ID
    month: str      # 対象月 YYYY-MM
    days: List[CalendarDay]  # 日ごとの記録リスト
