
import sys 
from pathlib import Path

print('スクリプト開始')

sys.path.append(str(Path(__file__).resolve().parents[1]))

print('パス追加完了')

from app.database import SessionLocal
from app.models.activity_menu import ActivityMenu

print('インポート完了')

def seed_activity_menus():
    print('関数開始')

    db = SessionLocal()
    print('データベースに接続成功')

    exsisting = db.query(ActivityMenu).first()

    if exsisting:
        print('⚠️ ActivityMenuはすでに存在します。Seedingをスキップ。')
        db.close()
        return
    print('🌱 ActivityMenuをSeeding中...')
        
    menus = [
        ActivityMenu(
           # idはマイグレーション時に、autoincrement設定をしているので自動で採番されます
           point= 1,
           name= '腕立て伏せ(10分)'
           # description を省略すると、自動的に NULL になる
        ),   
        ActivityMenu(point= 1, name= '階段昇降(10分)'),
        ActivityMenu(point= 1, name= '体操(10分)', description= 'ラジオ体操・腹筋・背筋など'),

        ActivityMenu(point= 2, name= 'ヨガ・ストレッチ(20分)'),
        ActivityMenu(point= 2, name= 'クランチ(10分)'),
        ActivityMenu(point= 2, name= 'スクワット(10分)'),

        ActivityMenu(point= 3, name= 'ステップ運動(10分)', description= '10cmの高さで足踏み'),
        ActivityMenu(point= 3, name= 'フラフープ(10分)'),
        ActivityMenu(point= 3, name= 'ウォーキング(20分)', description= '散歩'),

        ActivityMenu(point= 4, name= 'ヨガ・ストレッチ(30分)'),
        ActivityMenu(point= 4, name= '体操(20分)', description= 'ラジオ体操・腹筋・背筋など'),
        ActivityMenu(point= 4, name= 'なわとび(10分)', description= '100回以下/分で両足跳び'),

        ActivityMenu(point= 5, name= 'サイクリング(20分)', description= '楽なペースで'),
        ActivityMenu(point= 5, name= '散歩(30分)', description= 'ペットと一緒にでも良い'),
        ActivityMenu(point= 5, name= 'トランポリン(15分)', description= '飛び跳ねる運動'),

        ActivityMenu(point= 6, name= 'ジョギング(15分)', description= '自分のペースで'),
        ActivityMenu(point= 6, name= '卓球(30分)'),
        ActivityMenu(point= 6, name= 'アクティブビデオゲーム(30分)', description= '全身を使うゲーム'),

        ActivityMenu(point= 7, name= 'サイクリング(30分)', description= '楽なペースで'),
        ActivityMenu(point= 7, name= '子供と遊ぶ(30分)', description= '歩いたりして子供と遊ぶほどほどの労力'),
        ActivityMenu(point= 7, name= 'キャッチボール(30分)', description= '投球練習'),

        ActivityMenu(point= 8, name= '水泳平泳ぎ(30分)'),
        ActivityMenu(point= 8, name= 'バドミントン(30分)'),
        ActivityMenu(point= 8, name= 'なわとび(20分)', description= '100回以下/分で両足跳び'),

        ActivityMenu(point= 9, name= '子供と活発に遊ぶ(30分)', description= '走ったりして子供と遊ぶきつい労力'),
        ActivityMenu(point= 9, name= '水泳クロール(30分)', description= '27~41m/分'),
        ActivityMenu(point= 9, name= 'サッカー(30分)'),

        ActivityMenu(point= 10, name= 'ハイキング(1時間)', description= 'ゆっくりと歩く'),
        ActivityMenu(point= 10, name= 'なわとび(30分)', description= '100回以下/分で両足跳び'),
        ActivityMenu(point= 10, name= 'ジョギング(40分)', description= '自分のペースで')
    ]

    for menu in menus:
        db.add(menu)

    db.commit()

    db.close()

    print(f'{len(menus)}件の運動メニューをSeeding完了')   
    print('ポイント1-10 × 各3メニュー = 計30レコード')

if __name__ =='__main__': #インデントなし
        seed_activity_menus()
        print('全て完了')