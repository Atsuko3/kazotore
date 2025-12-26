# backend/app/service/activity.py

from datetime import date as date_type
from sqlalchemy.orm import Session
from fastapi import HTTPException, status

from app.models.activity import Activity
from app.schemas.activity import ActivityCreate, ActivityUpdate

# 指定されたuser_id × dateの運動記録を既にあれば更新,なければ新規作成
def create_or_update_activity(  
    db: Session,
    data: ActivityCreate,
) -> Activity:
    target_date = data.date or date_type.today() # 1日1人1記録 date未指定なら当日

    # 未来日は選択不可（カレンダーでも防ぐが、念のため）
    if target_date > date_type.today():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Future date is not allowed",
        )

    # 既存レコードを探す
    activity = (
        db.query(Activity)
        .filter(
            Activity.user_id == data.user_id,
            Activity.date == target_date,
        )
        .first()
    )

    if activity:
        # 既存があれば更新
        activity.point = data.point
    else:
        # なければ新規作成
        activity = Activity(
            user_id=data.user_id,
            point=data.point,
            date=target_date,
        )
        db.add(activity)

    db.commit()
    db.refresh(activity)
    return activity

# activity_idを指定してポイントを更新
def update_activity(
    db: Session,
    activity_id: int,
    data: ActivityUpdate,
) -> Activity:
    activity = db.query(Activity).get(activity_id)

    if not activity:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Activity not found",
        )

    activity.point = data.point
    db.commit()
    db.refresh(activity)
    return activity

# activity_idを指定して削除
def delete_activity(
    db: Session,
    activity_id: int,
) -> None:
    activity = db.query(Activity).get(activity_id)

    if not activity:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Activity not found",
        )

    db.delete(activity)
    db.commit()
