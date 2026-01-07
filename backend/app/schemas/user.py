from datetime import date, datetime
from typing import Optional

from pydantic import BaseModel


# 受け取る形（POST /users）
class UserCreate(BaseModel):
    family_id: str
    name: str
    color: str
    birthday: date
    firebase_uid: Optional[str] = None


# 返す形（登録後に返すユーザー情報）
class UserOut(BaseModel):
    id: str
    family_id: str
    name: str
    color: str
    birthday: date
    firebase_uid: Optional[str] = None

    class Config:
        from_attributes = True
