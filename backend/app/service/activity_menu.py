from sqlalchemy.orm import Session

from app.models.activity_menu import ActivityMenu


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
