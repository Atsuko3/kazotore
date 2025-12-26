# backend/app/schemas/activity.py

from datetime import date
from pydantic import BaseModel, Field
from typing import Optional


# リクエスト　運動記録の作成・更新（POST /activity）
class ActivityCreate(BaseModel):
    user_id: str
    point: int
    date: Optional[date] = None  # 記録日 未指定の場合は当日
        

#  運動記録のレスポンス
class ActivityResponse(BaseModel):
    id: int
    user_id: str
    point: int
    date: date

    class Config:
        from_attributes = True  # SQLAlchemy→schema変換の許可
