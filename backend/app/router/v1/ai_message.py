from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.ai_message import AIMessageResponse
from app.service.ai_message import generate_ai_message
from app.core.auth import get_current_user_uid

router = APIRouter()

# AIメッセージ取得エンドポイント
@router.get('/ai-message', response_model=AIMessageResponse)
async def get_ai_message(
    current_user_uid: str = Depends(get_current_user_uid),
    db: Session = Depends(get_db)
):
    print('AIメッセージ取得エンドポイント呼び出し...')

    result = generate_ai_message(
        current_user_uid= current_user_uid,
        db= db
    )

    print('AIレスポンス返却...')
    return result