from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.router.deps import get_db
from app.schemas.family import FamilyCreate, FamilyOut
from app.service.family import create_family

from app.core.auth import get_current_user  # 認証

router = APIRouter()


@router.post("/families", response_model=FamilyOut)
def post_families(
    payload: FamilyCreate,
    db: Session = Depends(get_db),
    user: dict = Depends(get_current_user),  # 認証（ログインしていない人は、このAPIに入れない）
) -> FamilyOut:
    family = create_family(db, payload)
    return family
