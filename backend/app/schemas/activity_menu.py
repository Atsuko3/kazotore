# 運動メニュー　APIが返すJSONの形の設計図

from typing import Optional, List
from pydantic import BaseModel


class ActivityMenuItem(BaseModel):
    id: int
    name: str
    description: Optional[str] = None


class ActivityMenuGroup(BaseModel):
    point: int
    menus: List[ActivityMenuItem]
