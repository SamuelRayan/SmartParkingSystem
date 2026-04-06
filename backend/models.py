from sqlalchemy import Column, Integer, Boolean, DateTime, ForeignKey, String
from database import Base
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime

class ParkingEvent(Base):
    __tablename__ = "parking_events"

    id = Column(Integer, primary_key=True, index=True)
    slot_number = Column(Integer)
    is_occupied = Column(Boolean)
    timestamp = Column(DateTime, default=datetime.utcnow)

class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)
    slot_number = Column(Integer)
    level = Column(Integer)
    booking_time = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)


class ParkingSession(Base):
    __tablename__ = "parking_sessions"

    id = Column(Integer, primary_key=True, index=True)
    slot_number = Column(Integer)
    booking_id = Column(Integer, ForeignKey("bookings.id"), nullable=True)
    entry_time = Column(DateTime)
    exit_time = Column(DateTime)
    duration_seconds = Column(Integer)