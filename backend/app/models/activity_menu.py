from sqlalchemy import Column, Integer, String, Date, DateTime, Text;
from app.database import Base

class ActivityMenu(Base):
    __tablename__ = 'activity_menus'

    id = Column(Integer, primary_key=True, autoincrement=True)
    point = Column(Integer, nullable=False)
    name = Column(String(100), nullable=False)
    description = Column(Text, nullable=True)

