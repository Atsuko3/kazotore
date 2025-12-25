from fastapi import FastAPI

# v1 API のルーター（各機能の API をまとめたもの）
from app.router.v1.router import router as v1_router

# FastAPI アプリケーション本体
app = FastAPI(title="かぞトレ API")

# v1 API を /api 配下に登録
app.include_router(v1_router, prefix="/api")

