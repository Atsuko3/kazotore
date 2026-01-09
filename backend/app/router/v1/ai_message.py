from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from openai import OpenAI  # ← OpenAPI ではなく OpenAI
import os

from app.database import get_db
from app.schemas.ai_message import AIMessageResponse
from app.core.auth import get_current_user_uid
from app.service.activity_summary import get_activity_summary
from app.models.user import User

router = APIRouter(prefix='/ai-message', tags=['ai-messages'])

# OpenAI クライアントの初期化
client = OpenAI(api_key=os.getenv('OPENAI_API_KEY'))

# AIメッセージ取得エンドポイント
@router.get('', response_model=AIMessageResponse)
async def get_ai_message(
    current_user_uid: str = Depends(get_current_user_uid),
    db: Session = Depends(get_db)
):
    try:
        print('=' * 20)
        print('AIメッセージ生成開始')
        print(f'Firebase UID: {current_user_uid}')
        print('=' * 20)

        user = db.query(User).filter(User.firebase_uid == current_user_uid).first()
        
        if not user:
            print(f'❌ ユーザーが見つかりません: {current_user_uid}')
            raise HTTPException(status_code=404, detail='ユーザーが見つかりません')

        print(f'✅ ユーザー取得: {user.name} (id: {user.id})')
        
        print('家族合計ポイントを取得中...')
        activity_summary = get_activity_summary(db=db, current_user_uid=current_user_uid)
        family_total = activity_summary.total_points

        print(f'✅ 家族合計ポイント: {family_total}/100')

        # ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        # ステップ3: プロンプト作成
        # ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

        print('プロンプト生成中...')
        
        prompt = f"""
あなたは家族の運動習慣を応援する明るく親しみやすいAIコーチです。
ユーザーが運動記録画面を開きました。

【ユーザー情報】
- 名前: {user.name}
- 家族合計ポイント: {family_total}/100ポイント

【メッセージの条件】
- ポジティブで前向きな内容
- 2-3文で簡潔に
- 絵文字を1-2個含める
- 今日の運動を促す内容

【ポイント別の条件】
- 0ポイント: 初めての運動を促す
- 10ポイント到達: 特にお祝いする
- 50ポイント到達: さらにお祝いする
- 85ポイント以上: 100ポイント達成が近いことを強調
- 100ポイント以上: 達成感を強調し、次の目標を設定するよう促す

【口調】
- ユーザーに寄り添った言葉遣い
- 「〜しましょう！」「〜ですね！」などの優しい表現
- 命令口調は避ける

以上の条件を満たすように、ユーザーに向けた励ましのメッセージを作成してください。
"""

        print('✅ プロンプト生成完了')


        # ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        # ステップ4: OpenAI API呼び出し
        # ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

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
            max_tokens=150,
            temperature=0.8,
        )
        
        # AIが生成したメッセージを取得
        # response(返答全体)の中から[0]のmessageのcontentに生成されたメッセージを抽出
        message = response.choices[0].message.content.strip()
        
        print('✅ OpenAI APIからの応答受信完了')
        print(f'生成されたメッセージ: {message}')
        print('=' * 80)
        
        
        # ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        # ステップ5: レスポンス返却
        # ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        
        return AIMessageResponse(
            message=message,
            family_total=family_total
        )
        
    except HTTPException:
        
        raise
        
    except Exception as e:
        # その他のエラー
        print(f"❌ AIメッセージ生成中にエラー発生: {e}")
        print("=" * 80)
        
        # フォールバック（エラー時のデフォルトメッセージ）
        fallback_message = "今日も運動を頑張りましょう！💪 一歩一歩が大切です！"

        return AIMessageResponse(
            message=fallback_message,
            family_total=0
        )