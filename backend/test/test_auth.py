import pytest
from unittest.mock import patch, MagicMock
from fastapi import HTTPException
import anyio

from app.core.auth import get_current_user, get_current_user_uid

class TestAuth:

    # 正常系: JWTが正しく、認証ユーザーの取得に成功する
    def test_get_current_user_success(self, setup_test_user_and_family):
        with patch('app.core.auth.verify_firebase_token') as mock_verify:
            mock_verify.return_value = {'uid': setup_test_user_and_family['user'].firebase_uid}

            result = anyio.run(
                get_current_user,
                'Bearer mock-token'
            )
            assert result['uid'] == setup_test_user_and_family['user'].firebase_uid

    # 異常系: Authorizationヘッダーが存在しない場合
    def test_get_current_user_without_authorization(self):
        with pytest.raises(HTTPException) as exc:
            # AuthorizationをNoneとして実行
            anyio.run(
                get_current_user,
                None
            )
            assert exc.value.status_code == 401
            
    # 異常系: Firebase検証でエラーが発生した場合
    def test_get_current_user_invalid_token(self):
        with patch('app.core.auth.verify_firebase_token') as mock_verify:
            # エラーと仮定
            mock_verify.side_effect = Exception('Invalid token')
            with pytest.raises(Exception) as exc:
                anyio.run(
                    get_current_user,
                    authorization='Bearer invalid-token'
                )
                assert exc.value.status_code == 401

    # 正常系: AuthorizationヘッダーからUIDを取り出せる
    def test_get_current_user_uid_success(self, setup_test_user_and_family):
        with patch('app.core.auth.verify_firebase_token') as mock_verify:
            mock_verify.return_value = {
                'uid': setup_test_user_and_family['user'].firebase_uid
            }

            uid = get_current_user_uid(
                authorization='Bearer mock-token'
            )

            assert uid == setup_test_user_and_family['user'].firebase_uid