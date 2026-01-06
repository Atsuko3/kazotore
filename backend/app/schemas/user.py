from datetime import date, datetime
from typing import Optional

from pydantic import BaseModel


# 受け取る形（POST /users）
class UserCreate(BaseModel):
    family_id: str
    name: str
    color: str
    birthday: date

    # 母かどうか（母だけ firebase_uid をJWTから入れるため）
    is_mother: bool = False


# 返す形（登録後に返すユーザー情報）
class UserOut(BaseModel):
    id: str
    family_id: str
    firebase_uid: Optional[str] = None
    name: str
    color: str
    birthday: date
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True
