from fastapi import HTTPException, Depends
from sqlalchemy.orm import Session
from openai import OpenAI
import os

from app.schemas.ai_message import AIMessageResponse
from app.service.activity_summary import get_activity_summary
from app.models.user import User

# OpenAI クライアントの初期化
client = OpenAI(api_key=os.getenv('OPENAI_API_KEY'))

def generate_ai_message(
  current_user_uid: str,
  db: Session
  ) -> AIMessageResponse:

    try:
        print('=' * 20)
        print('AIメッセージ生成開始')
        print(f'Firebase UID: {current_user_uid}')
        print('=' * 20)

        # ユーザー情報を取得
        user = db.query(User).filter(User.firebase_uid == current_user_uid).first()
        
        if not user:
            print(f'❌ ユーザーが見つかりません: {current_user_uid}')
            raise HTTPException(status_code=404, detail='ユーザーが見つかりません')

        print(f'✅ ユーザー取得: {user.name} (id: {user.id})')
        
        # 家族合計ポイントを取得
        print('家族合計ポイントを取得中...')
        activity_summary = get_activity_summary(
          db=db,
          current_user_uid=current_user_uid
        )
        family_total = activity_summary.family.family_total_point

        print(f'✅ 家族合計ポイント: {family_total}/100')
        
        # プロンプトの作成
        print('プロンプト生成中...')
        prompt = f"""
あなたは家族の運動習慣を応援する明るく親しみやすいAIコーチです。
ユーザーが運動記録画面を開きました。

【ユーザー情報】
- 家族合計ポイント: {family_total}/100ポイント

【メッセージの条件】
- ポジティブで前向きな内容
- 1文で簡潔に
- 絵文字を最低1個は含める
- 運動していることを褒める内容

【ポイント別の条件】
- 0ポイント: 初めての運動を促す、運動していることを褒める
- 10ポイント到達: 特にお祝いする、運動習慣が継続できていることを褒める
- 50ポイント到達: さらにお祝いする、家族全体で頑張っていることを強調
- 85ポイント以上: 100ポイント達成が近いことを強調
- 100ポイント以上: 達成感を強調し、次の目標を設定するよう促す

【口調】
- ユーザーに寄り添った言葉遣い
- 「〜しましょう！」「〜ですね！」などの優しい表現
- 命令口調は避ける

以上の条件を満たすように、ユーザーに向けた励ましのメッセージを作成してください。
"""

        print('✅ プロンプト生成完了')
        print('OpenAI API呼び出し中...')
        
        response = client.chat.completions.create(
            model='gpt-4o-mini',  
            messages=[
                {
                    'role': 'system',  # AIの役割・性格を設定
                    'content': 'あなたは家族の運動習慣を応援する明るく親しみやすいAIコーチです。'
                },
                {
                    'role': 'user',  
                    'content': prompt
                }
            ],
        )
        
        # AIが生成したメッセージを取得
        # response(返答全体)の中から[0]のmessageのcontentに生成されたメッセージを抽出
        message = response.choices[0].message.content.strip()
        
        print('✅ OpenAI APIからの応答受信完了')
        print(f'生成されたメッセージ: {message}')
        print('=' * 20)
        
        return AIMessageResponse(
            message=message,
            family_total=family_total,
        )
        
    except HTTPException:
        raise
        
    except Exception as e:
        # その他のエラー
        print(f"\n❌ AIメッセージ生成中にエラー発生: {e}")
        print("=" * 20)

        # エラー時のデフォルトメッセージ
        fallback_message = "今日も運動を頑張りましょう！💪 一歩一歩が大切です！"
        
        print(f"⚠️  フォールバックメッセージを返却: {fallback_message}")
        print("=" * 20)
        
        return AIMessageResponse(
            message=fallback_message,
            family_total=0
        )