from sqlalchemy import Column, Integer, String, Date, DateTime, ForeignKey;
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base
import uuid

class User(Base):
    __tablename__ = 'users'

    id = Column(String(36), primary_key=True, default=uuid.uuid4)
    family_id = Column(String(36), ForeignKey("families.id"), nullable=False)
    firebase_uid = Column(String(128), nullable=True)
    name = Column(String(100), nullable=False)
    color = Column(String(20), nullable=False)
    birthday = Column(Date, nullable=False)
    created_at = Column(DateTime, default=func.now(), nullable=True)

    family = relationship('Family', back_populates='users')
    activities = relationship('Activity', back_populates='user')