from typing import List, Dict

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.router.deps import get_db
from app.service.activity_menu import get_activity_menus
from app.schemas.activity_menu import ActivityMenuGroup, ActivityMenuItem

router = APIRouter()


@router.get("/activity-menus", response_model=List[ActivityMenuGroup])
def list_activity_menus(db: Session = Depends(get_db)) -> List[ActivityMenuGroup]:
    # 1) DBから全件取得（point→id順で並んでいる想定）
    rows = get_activity_menus(db)

    # 2) pointごとにまとめる（グルーピング）
    grouped: Dict[int, List[ActivityMenuItem]] = {}
    for r in rows:
        grouped.setdefault(r.point, []).append(
            ActivityMenuItem(
                id=r.id,
                name=r.name,
                description=r.description,  # NULLならNoneとして入る
            )
        )

    # 3) APIの返却形にする（point順）
    result = [
        ActivityMenuGroup(point=point, menus=menus)
        for point, menus in sorted(grouped.items(), key=lambda x: x[0])
    ]
    return result
