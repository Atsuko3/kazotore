from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base
import os

DATABASE_URL = os.getenv('DATABASE_URL')

if not DATABASE_URL:
    raise ValueError('DATABASE_URL environment variable is not set')

print(f'Connecting to database ...')

engine = create_engine(
    DATABASE_URL,
    pool_pre_ping= True,
    echo= False
    )

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    """
    データベースセッションを取得
    FastAPI の Depends で使用
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()