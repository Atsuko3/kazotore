# DBの activity_menus テーブルから、運動メニューを全部取り出して、並び順を整えて返す
from sqlalchemy.orm import Session

from app.models.activity_menu import ActivityMenu

#関数定義（DBを読んでActivityMenuオブジェクトを複数返す）
def get_activity_menus(db: Session) -> list[ActivityMenu]:
    """
    activity_menusテーブルから全件取得する。
    表示順が安定するように point → id の順でソートして返す。
    """
    return (
        db.query(ActivityMenu)
        .order_by(ActivityMenu.point, ActivityMenu.id)
        .all()
    )
