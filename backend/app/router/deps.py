from typing import Generator
from sqlalchemy.orm import Session


from app.database import SessionLocal


def get_db() -> Generator[Session, None, None]:
    # DBセッションを作成
    db = SessionLocal()
    try:
        # API関数に db を渡す
        yield db
    finally:
        # API処理が終わったら必ずDB接続を閉じる
        db.close()
