from typing import Optional

from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.user import UserCreate


def create_user(
    db: Session,
    payload: UserCreate,
    firebase_uid: Optional[str],
) -> User:
    user = User(
        family_id=payload.family_id,
        firebase_uid=firebase_uid,  # 母だけ入る／それ以外は None
        name=payload.name,
        color=payload.color,
        birthday=payload.birthday,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user
