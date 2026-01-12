from sqlalchemy.orm import Session

from app.models.family import Family
from app.schemas.family import FamilyCreate

# 家族を1件作成してDBに保存し、その結果を返す関数
def create_family(db: Session, payload: FamilyCreate) -> Family:
    family = Family(name=payload.name)  # None のままでもOK（nullable=True）
    db.add(family)
    db.commit()
    db.refresh(family)
    return family
