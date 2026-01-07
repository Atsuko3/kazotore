# app/service/user.py
from sqlalchemy.orm import Session

from app.models.user import User
from app.models.family import Family
from app.schemas.user import UserCreate


def create_user(
    db: Session,
    payload: UserCreate,
    firebase_uid: str | None,
) -> User:
    """
    家族メンバー（母・父・子）を1人作成する

    - firebase_uid:
        - 母の場合: JWTから取得した uid
        - 父・子の場合: None
    """

    # family の存在チェック
    family = db.query(Family).filter(Family.id == payload.family_id).first()
    if family is None:
        raise ValueError("family not found")

    user = User(
        family_id=payload.family_id,
        name=payload.name,
        color=payload.color,
        birthday=payload.birthday,
        firebase_uid=firebase_uid,  # 母のみ入る
    )

    db.add(user)
    db.commit()
    db.refresh(user)
    return user

