# ===
# このファイルの役割：
# Firebase Admin SDK を初期化し、JWT を検証する（検証ツール）
# → フロントエンドから送られた JWT が本物かチェックするために必要なファイル
# ===

import firebase_admin 
from firebase_admin import credentials, auth
import os

# Firebase初期化済みフラグ: False
_firebase_initialized = False

# Firebaseを初期化
def initialize_firebase():

    global _firebase_initilized

    if _firebase_initialized:
        print('Firebaseは既に初期化されています')
        return
    
    #　環境変数を取得する
    cred_path = os.getenv(
        'FIREBASE_CREDENTIALS_PATH',
        '/app/firebase-credentials.json'
    )
    print(f'認証情報パス:{cred_path}')

    try:
        # JSONファイルから認証情報を読み込む
        cred = credentials.Certificate(cred_path)
        print('認証情報の読み込み成功')

        firebase_admin.initialize_app(cred)
        print('FirebaseAdminSDK初期化完了')

        # Firebase初期化済みフラグ: True
        firebase_admin.initialized = True
    
    except Exception as e:
        print(f'FirebaseAdminSDK初期化エラー:{e}')
        raise

# JWDを検証する
def verify_firebase_token(id_token:str) -> dict:

    try:
        #Firebaseで検証
        decoded_token = auth.verify_id_token(id_token)
        print(f'JWT検証成功: uid={decoded_token.get("uid")}')

        # デコードされたトークンを返す
        return decoded_token
    
    # エラーハンドリング
    except Exception as e:
        print(f'JWT検証失敗: {e}')
        raise