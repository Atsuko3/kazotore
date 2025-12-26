# backend/app/router/v1/activity.py

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.schemas.activity import ActivityCreate, ActivityUpdate, ActivityResponse
from app.service.activity import create_or_update_activity, update_activity, delete_activity,

router = APIRouter(prefix="/activity", tags=["activity"])

# 運動記録を作成or更新（1日1人1記録）modelsのUniqueConstraintで二重の記録を防いでいるため
@router.post("", response_model=ActivityResponse)
def create_activity(
    data: ActivityCreate,
    db: Session = Depends(get_db),
):
    return create_or_update_activity(db, data)


# 運動記録を更新 （現時点では1日1人1記録としているので拡張用）
@router.put("/{activity_id}", response_model=ActivityResponse)
def update_activity_by_id(
    activity_id: int,
    data: ActivityUpdate,
    db: Session = Depends(get_db),
):
    return update_activity(db, activity_id, data)


# 運動記録を削除
@router.delete("/{activity_id}")
def delete_activity_by_id(
    activity_id: int,
    db: Session = Depends(get_db),
):
    delete_activity(db, activity_id)
    return {"message": "deleted"}
