import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from datetime import datetime, date, timedelta
from unittest.mock import patch

from app.main import app
from app.database import get_db, Base

# Firebase SDKモック
@pytest.fixture(scope='session', autouse=True)
def mock_firebase():
    with patch('firebase_admin.initialize_app'):
        with patch('firebase_admin.credentials.Certificate'):
            yield

# テスト用データベース
@pytest.fixture(scope='function')
def test_db():
    # テスト用データベースURL
    SQLALCHEMY_DATABASE_URL = 'sqlite:///./test.db'
    
    # エンジン作成
    engine = create_engine(SQLALCHEMY_DATABASE_URL)
    
    # セッション作成
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    
    # テーブル作成
    Base.metadata.create_all(bind=engine)
    
    # セッション返却
    db = SessionLocal()
    try:
        yield db  # ★ test_db ではなく db を返す
    finally:
        db.close()
        Base.metadata.drop_all(bind=engine)

# テスト用ユーザーデータ（新規登録APIのリクエストボディで使用）
@pytest.fixture
def test_user_data():
    return {
        'email': 'test@example.com',
        'name': 'テストユーザ',
        'password': 'password2026'
    }

# モックFirebaseトークン
@pytest.fixture
def mock_firebase_token():
    """モックFirebaseトークン"""
    return 'mocked-firebase-token-1234567890'

# テスト用HTTPクライアント
@pytest.fixture
def client(test_db):
    def override_get_db():
        try:
            yield test_db
        finally:
            pass
    
    app.dependency_overrides[get_db] = override_get_db
    
    with TestClient(app) as c:
        yield c
    
    app.dependency_overrides.clear()

# DBに保存されたテスト用ユーザーデータとファミリーデータ（認証付きAPIで使用）
@pytest.fixture
def setup_test_user_and_family(test_db, test_user_data, mock_firebase_token):
    from app.models.family import Family
    from app.models.user import User
    
    # テスト用ファミリーの作成
    test_family = Family(
        id='family_test_uuid',
        name='テスト家族',
        last_reset_at=datetime.now() - timedelta(days=1)
    )
    test_db.add(test_family)
    test_db.commit()
    test_db.refresh(test_family)
    
    # テスト用ユーザの作成
    test_user = User(
        id='user_test_uuid',
        family_id=test_family.id,
        firebase_uid=mock_firebase_token,
        name=test_user_data['name'],
        color='#69D95F',
        birthday=date(1999, 11, 11),
        created_at=datetime.now()
    )
    test_db.add(test_user)
    test_db.commit()
    test_db.refresh(test_user)
    
    return {'user': test_user, 'family': test_family}