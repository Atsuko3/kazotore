import pytest
from fastapi.testclient import TestClient
from sqlAlchemy import create_engine
from sqlAlchemy.orm import sessionmaker
from app.main import app
from app.database import get_db, Base

# テスト用のデータベースURL
SQLALCHEMY_DATABASE_URL = 'sqlite:///./test.db'

# テスト用のデータベースエンジン
engine = create_engine(SQLALCHEMY_DATABASE_URL)

# テスト用のセッションローカル
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# テスト用のdbの作成（@pytest.fixture: テスト関数に引数として渡せる）
@pytest.fixture(scope="function")
def test_db():
  Base.metadata.create_all(bind=engine)  # テーブル作成
  db = SessionLocal()
  try:
    yield db
  finally:
    db.close()
    Base.metadata.drop_all(bind=engine)  # テーブル削除

# テスト用のクライアント: テスト用のデータベースを使う関数
@pytest.fixture(scope='function')
def client(db):
  def override_get_db():
    try:
      yield db
    finally:
      pass

    # get_db関数(本番用)をoverride_get_db関数(テスト用)に差し替え
    app.dependency_overrides[get_db] = override_get_db

    # TestClientの生成してクライアントに渡す
    with TestClient(app) as c:
      yield c

      app.dependency_overrides.clear() # 差し替えをクリア

# テスト用のユーザデータ
@pytest.fixture
def test_user_data():
    return {
      'email': 'test@example.com',
      'name': 'テストユーザ',
      'hashed_password': 'password2026'
    }

@pytest.fixture
def mock_firebase_token():
    return 'mocked_firebase_token-1234567890'