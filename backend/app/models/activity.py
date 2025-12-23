from sqlalchemy import Column, Integer, String, Date, ForeignKey, UniqueConstraint
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base

class Activity(Base):
    __tablename__ = 'activities'

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    date = Column(Date, nullable=False)
    point = Column(Integer, nullable=False)

    user = relationship('User', back_populates='activities')
    menu = relationship('ActivityMenu', back_populates='activities')

    __table_args__ = (
        UniqueConstraint('user_id', 'date', name='unique_user_date'),
    )