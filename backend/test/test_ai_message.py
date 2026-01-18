import pytest
from unittest.mock import patch, MagicMock


class TestAIMessageAPI:
    
    # 正常系: AIメッセージ取得APIが成功する
    def test_get_ai_message_success(self, client, setup_test_user_and_family):

        with patch('app.service.ai_message.client') as mock_client:
            
            mock_client.chat.completions.create.return_value = MagicMock(
                choices=[
                    MagicMock(
                        message=MagicMock(
                            content='お疲れ様です！今日も運動するあなたを尊敬します✨'
                        )
                    )
                ]
            )
            
            with patch('app.core.auth.verify_firebase_token') as mock_verify:
                mock_verify.return_value = {'uid': setup_test_user_and_family['user'].firebase_uid}
                
                response = client.get(
                    '/api/ai-message',
                    headers={'Authorization': 'Bearer mock-token'}
                )
                
                assert response.status_code == 200
                data = response.json()
    
    # 異常系: 認証なしでAIメッセージ取得APIにアクセス
    def test_get_ai_message_unauthorized(self, client):
        response = client.get('/api/ai-message')
        assert response.status_code == 422
    
    # エラー時にfallbackメッセージが返ってくる
    def test_get_ai_message_fallback_on_error(self, client, setup_test_user_and_family):
        with patch('app.service.ai_message.client') as mock_client:
            
            mock_client.chat.completions.create.side_effect = Exception('OpenAI API Error')
            
            with patch('app.core.auth.verify_firebase_token') as mock_verify:
                mock_verify.return_value = {'uid': setup_test_user_and_family['user'].firebase_uid}
                
                response = client.get(
                    '/api/ai-message',
                    headers={'Authorization': 'Bearer mock-token'}
                )
                
                assert response.status_code == 200
                data = response.json()
                assert 'message' in data
                
                expected_fallback = "今日も運動を頑張りましょう！💪 一歩一歩が大切です！"
                assert data['message'] == expected_fallback
            