from typing import Optional

from sqlalchemy.orm import Session

from app.models.user import User
from app.models.family import Family
from app.schemas.user import UserCreate


def create_user(
    db: Session,
    payload: UserCreate,
    firebase_uid: Optional[str],
) -> User:
    """
    家族メンバー（母・父・子）を1人作成する

    - firebase_uid:
        - 母の場合: JWTから取得した uid
        - 父・子の場合: None
    """
    family = db.query(Family).filter(Family.id == payload.family_id).first()
    if family is None:
        raise ValueError("family not found")

    user = User(
        family_id=payload.family_id,
        name=payload.name,
        color=payload.color,
        birthday=payload.birthday,
        firebase_uid=firebase_uid,
    )

    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def get_user_by_firebase_uid(db: Session, firebase_uid: str) -> Optional[User]:
    """
    Firebase UIDに紐づくユーザー（主にアプリのメイン利用者）を1名取得する
    """
    return db.query(User).filter(User.firebase_uid == firebase_uid).first()

def get_family_members(db: Session, family_id: str) -> list[User]:
    """
    指定された family_id に属するすべての家族メンバー（父・母・子など全員）を取得する
    """
    return db.query(User).filter(User.family_id == family_id).all()
