from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
import os 
import json
# v1 API のルーター（各機能の API をまとめたもの）
from app.router.v1.router import router as v1_router

from app.core.firebase import initialize_firebase
from app.core.auth import get_current_user

# FastAPI アプリケーション本体
app = FastAPI(title="かぞトレ API")

# CORS設定
origin = os.getenv('CORS_ORIGINS','["http://localhost:3000"]')

try:
    cors_origins = json.loads(origin)
except json.JSONDecodeError as e:
    print('CORS_ORIGINの形式が不正です')
    cors_origins= ["http://localhost:3000"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*']
    )

# アプリ起動時の認証処理
@app.on_event('startup')
async def initialize_application():
    print('アプリ起動中...')
    
    # Firebase初期化処理（core/firebase.py）
    initialize_firebase()
    print('✅ 初期化完了')

# v1 API を /api 配下に登録
app.include_router(v1_router, prefix="/api")

# ヘルスチェック
@app.get('/')
def read_root():
    return {
        'status: ok',
        'message: API is running'
        }