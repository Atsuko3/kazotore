# ===
# このファイルの役割：
# APIリクエストからJWTを取り出して検証し、firebase.pyの関数を呼ぶ（検証ツールを使う）
# ===

from fastapi import Header, HTTPException, status
from typing import Optional

from app.core.firebase import verify_firebase_token

async def get_current_user(
        authorization: Optional[str] = Header(None)
) -> dict:
    
    if not authorization:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='認証が必要です。ログインしてください。',
            headers={'WWW-Authenticate: Bearer'}
            )
    # Authorization ヘッダーの標準的な形式: 'Bearer <トークン>'
    if not authorization.startswith('Bearer'):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='認証形式が不正です。Bearer <token>の形式で送信してください。',
            headers={'WWW-Authenticate: Bearer'}
            )
    # JWTを取り出す
    # authorization = "Bearer eyJhbGciOiJSUzI1NiIs..."
    # ↓ split("Bearer ") で分割
    # ["", "eyJhbGciOiJSUzI1NiIs..."]
    # ↓ [1] で2番目の要素を取得
    id_token = authorization.split('Bearer')[1]
    print(f'🔑 JWTを取得: {id_token[:20]}...')

    try:
        # verify_firebase_token() を呼び出す
        decoded_token = verify_firebase_token(id_token)
        return decoded_token
    
    # エラーハンドリング
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            details=f'トークンが無効です: {str(e)}',
            headers={'WWW-Authenticate: Bearer'}
            )
    