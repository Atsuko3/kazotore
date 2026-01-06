from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.router.deps import get_db
from app.core.auth import get_current_user
from app.schemas.user import UserCreate, UserOut
from app.service.user import create_user

router = APIRouter()


@router.post("/users", response_model=UserOut)
def post_users(
    payload: UserCreate,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user),  # 認証
) -> UserOut:
    # 母だけ firebase_uid を JWT から入れる
    firebase_uid = None
    if payload.is_mother:
        firebase_uid = current_user.get("uid")
        if not firebase_uid:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="JWTからuidが取得できませんでした。",
            )

    user = create_user(db=db, payload=payload, firebase_uid=firebase_uid)
    return user
