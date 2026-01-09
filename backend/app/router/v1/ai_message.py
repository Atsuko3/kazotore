from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from openai import OpenAI
import os

from app.database import get_db
from app.schemas.ai_message import AIMessageRequest, AIMessageResponse
from app.core.auth import get_current_user
from app.service.activity_summary import get_activity_summary
from app.models.user import User

router = APIRouter(prefix='/ai_message', tags=['ai_messages'])

# OpenAIクライアントの初期化
client = OpenAI(api_key=os.getenv('OPENAI_API_KEY'))

@router.get('', response_model=AIMessageResponse)
def get_ai_messages(
    request: AIMessageRequest,
    user: str = Depends(get_current_user),
    db: Session = Depends(get_db)):
    """
    AIメッセージを取得するエンドポイント
    """
    print('=' * 20)
    print(f'AIメッセージの生成開始...')
    print(f'リクエスト内容: {request}')
    print(f'ユーザー取得: {user.name} (uid: {user.uid})')
    print('=' * 20)
    
    print('家族合計ポイントを取得中...')

    # DB上の現在のユーザー情報を取得
    user = db.query(User).filter(User.firebase_uid == user.uid).first()

    # 家族合計ポイントを取得
    family_total = get_activity_summary(db=db, current_user_uid=user.uid).total_points
    print(f'家族合計ポイント: {family_total}')

    print('プロンプトを生成中...')
    if request.context == 'initial': # initial: 運動記録画面を開いたとき
        prompt = f"""
        あなたは家族の運動習慣を応援する明るく、親しみやすいAIコーチです。
        ユーザーが運動記録画面を開きました。

        【ユーザー情報】
        - 名前: {user.name}
        - 家族合計ポイント: {family_total}ポイント
        - 目標ポイント: 100ポイント

        【メッセージ条件】
        - ポジティブで前向きな内容
        - 2-3文で簡潔に
        - 絵文字を1-2個含める
        - 今日の運動を促す内容

        【現在のポイント別条件】
        - 0ポイントの場合は、初めての運動を促す
        - 10ポイントに達成した場合は特にお祝いする
        - 50ポイントに達成した場合は更にお祝いする
        - 100ポイント達成が近い場合（85ポイント以上）は特に強調する
        - 100ポイントを超えた場合は達成感を強調し、次の目標を設定するよう促す

        【口調】
        - ユーザーに寄り添った言葉遣い
        - 「〜しましょう!」「〜ですね!」などの優しい表現
        - 命令口調は避ける

        
        以上の条件を満たすように、ユーザーに向けた励ましのメッセージを作成してください。
        """
    print('プロンプト生成完了！')
    
    print('OpenAI APIへリクエスト送信中...')
    response = client.chat.completions.create(
        model= 'gpt-4o-mini',
        messages=[
          {
            'role':'system', # AIの役割・性格を設定
            'content':'あなたは家族の運動習慣を応援する明るく、親しみやすいAIコーチです。'
          },
          {
            'role':'user', 
            'content': prompt
          }
          ])
    
    # AIが生成したメッセージを取得
    # response(返答全体)の中から[0]のmessageのcontentに生成されたメッセージを抽出
    message = response.choices[0].message.content.strip()
    print('✅ OpenAI APIからの応答受信完了')
    print(f'生成されたメッセージ: {message}')

    return AIMessageResponse(
      message=message,
      family_total=family_total
    )

    # except HTTPException:
    #   raise

    # except Exception as e:
    #     print(f'❌ AIメッセージ生成中にエラー発生:) {e}')

    #     fallback_message =  '今日も運動を頑張りましょう！一歩一歩が大切です💪'

    #     return AIMessageResponse(
    #         message=fallback_message,
    #         family_total=0
    #     )

