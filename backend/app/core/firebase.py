# ===
# このファイルの役割：
# Firebase Admin SDK を初期化し、JWT を検証する
# → フロントエンドから送られた JWT が本物かチェックするために必要なファイル
# ===

import firebase_admin 
from firebase_admin import credentials, auth
import os

# Firebase初期化済みフラグ
_firebase_initialized = False

def initialize_firebase():
    """
    Firebase Admin SDKを初期化
    アプリ起動時に1回だけ呼ばれる
    """

    global _firebase_initilized

    if _firebase_initialized:
        return
    
    cred_path = os.getenv(
        'FIREBASE_CREDENTIALS_PATH',
        '/app/firebase-credentials.json'
    )
    try:
        # 認証情報を読み込む
        cred = credentials.Certifcate(cred_path)
        print('FirebaseAdminSDK初期化')
        # Firebase初期化
        firebase_admin.initialized = True
    
    except Exception as e:
        print(f'FirebaseAdminSDK初期化エラー:{e}')
        raise

def verify_firebase_token(id_token:str) -> dict:
    """
    1. JWT を Firebase に送る
    2. Firebase が「本物」と確認
    3. ユーザー情報を返す
    
    """
    try:
        #Firebaseで検証
        decoded_token = auth.verify_id_token(id_token)
        return decoded_token
    
    except Exception as e:
        print(f'トークン検証失敗:{e}')
        raise


