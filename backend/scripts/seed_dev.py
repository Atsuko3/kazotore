import sys
from pathlib import Path
from datetime import date

sys.path.append(str(Path(__file__).resolve().parents[1]))

from app.database import SessionLocal
from app.models import Family, User, Activity, ActivityMenu


def seed_dev_data():
    """
    開発用のテストデータを投入
    
    注意: これは開発環境専用
    本番環境では実行しない
    """
    
    db = SessionLocal()
    
    existing_family = db.query(Family).first()
    if existing_family:
        print("⚠️  開発用データは既に存在します。スキップします。")
        db.close()
        return
    
    print("🌱 開発用テストデータをSeeding中...")
    
    # テスト用家族「田中ファミリー」を作成
    tanaka_family = Family(
        name="田中ファミリー"
        # id, created_at, last_reset_at は自動で設定される
    )
    db.add(tanaka_family)
    db.flush()  # id を取得するため
    
    print(f"✅ テスト用家族を作成: {tanaka_family.name}")
    
    users = [
        User(
            family_id=tanaka_family.id,
            firebase_uid="dev_tanaka_father_uid",  # 開発用のダミーUID
            name="田中花子",
            color="#FA6A6A",  
            birthday=date(1987, 4, 15)
        ),
        User(
            family_id=tanaka_family.id,
            firebase_uid=None, 
            name="田中一郎",
            color="#69D95F",  
            birthday=date(1987, 8, 23)
        ),
        User(
            family_id=tanaka_family.id,
            firebase_uid=None,
            name="田中太郎",
            color="#F2D97E",  
            birthday=date(2018, 3, 10)
        )
    ]
    
    for user in users:
        db.add(user)
    
    db.commit()
    db.close()
    
    print(f"{len(users)}名のユーザーを作成")
    print("田中ファミリー: 父・母・子")
    print("")
    print("⚠️ 注意: これは開発用のテストデータです")

if __name__ == "__main__":
    seed_dev_data()