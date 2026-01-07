from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.router.deps import get_db
from app.core.auth import get_current_user
from app.schemas.user import UserCreate, UserOut
from app.service.user import create_user
from app.models.user import User

router = APIRouter()


@router.post("/users", response_model=UserOut)
def post_users(
    payload: UserCreate,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user),  # 認証（母のみ）
) -> UserOut:
    """
    家族メンバー（母・父・子）を登録するAPI（MVP）

    仕様：
    - ログインしている代表者（母）だけが実行できる
    - 最初に登録される user は「母」とみなす
    - 母のみ firebase_uid を保持する
    - 父・子は firebase_uid = None
    """

    # デフォルトは firebase_uid なし（父・子）
    firebase_uid = None

    # この family に user がまだ1人もいない場合 → 母
    existing_user = (
        db.query(User)
        .filter(User.family_id == payload.family_id)
        .first()
    )

    if existing_user is None:
        # 最初の1人 = 母
        firebase_uid = current_user.get("uid")
        if not firebase_uid:
            # 通常は起きないが、安全のため
            raise HTTPException(
                status_code=401,
                detail="JWTからuidが取得できませんでした。",
            )

    try:
        user = create_user(
            db=db,
            payload=payload,
            firebase_uid=firebase_uid,
        )
        return user

    except ValueError:
        # family が存在しない場合
        raise HTTPException(status_code=404, detail="family not found")

