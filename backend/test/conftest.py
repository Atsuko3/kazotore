import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.main import app
from app.database import get_db, Base
from datetime import datetime, date, timedelta

# テスト用のデータベースURL
SQLALCHEMY_DATABASE_URL = 'sqlite:///./test.db'

# テスト用のデータベースエンジン
engine = create_engine(SQLALCHEMY_DATABASE_URL)

# テスト用のセッションローカル
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# テスト用のdbの作成（@pytest.fixture: テスト関数に引数として渡せる）
@pytest.fixture(scope="function")
def db():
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

    # get_db関数(本番用)をoverride_get_test_db関数(テスト用)に差し替え
    app.dependency_overrides[get_db] = override_get_db

    # TestClientの生成してクライアントに渡す
    with TestClient(app) as c:
      yield c

      app.dependency_overrides.clear() # 差し替えをクリア

# テスト用のユーザデータ(新規登録APIのリクエストボディで使用)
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

# DBに保存されたテスト用ユーザとファミリーデータ(認証付きAPIのテストで使用)
@pytest.fixture
def setup_test_user_and_family(db, test_user_data):
  from app.models.user import User
  from app.models.family import Family
  
  # テスト用ファミリーの作成
  test_family = Family(
      id ='family_test_uuid',
      name ='テスト家族',
      last_reset_at = datetime.now() - timedelta(days=1)
  )
  db.add(test_family)
  db.commit()
  
  # テスト用ユーザの作成
  test_user = User(
      id ='user_test_uuid',
      family_id = test_family.id,
      firebase_uid = 'mocked_firebase_token-1234567890',
      name = test_user_data['name'],
      color = 'blue',
      birthday = date(1999, 11, 11),
      created_at = datetime.now()
  )
  db.add(test_user)
  db.commit()

  return{ 'user': test_user, 'family': test_family }
      
