from sqlalchemy import Column, Integer, String, DateTime;
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base
import uuid

class Family(Base):
    __tablename__ = 'families'

    id = Column(String(36), primary_key=True, default=uuid.uuid4)
    name = Column(String(100), nullable=True)
    created_at = Column(DateTime, default=func.now(), nullable=False)
    last_reset_at = Column(DateTime, default=func.now(), nullable=False)

    users = relationship("User", back_populates="family")