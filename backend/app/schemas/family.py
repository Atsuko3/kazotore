from datetime import datetime
from typing import Optional
from pydantic import BaseModel

# 家族作成リクエスト（POST /families）
class FamilyCreate(BaseModel):
    # 省略OK / null OK にする
    name: Optional[str] = None

# 家族作成レスポンス（POST /families の返却など）
class FamilyOut(BaseModel):
    id: str
    name: Optional[str]
    last_reset_at: datetime

    # SQLAlchemyモデルをそのまま返してもPydanticが読み取れるようにする設定
    class Config:
        from_attributes = True
