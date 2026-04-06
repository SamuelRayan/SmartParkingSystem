from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base, SessionLocal
from models import ParkingEvent, Booking, ParkingSession
from sqlalchemy.orm import Session
from datetime import datetime
active_sessions = {}


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all origins (for development)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

@app.post("/update")
def update_slot(slot_number: int, occupied: bool):
    db: Session = SessionLocal()
    now = datetime.utcnow()

    print("Update received:", slot_number, occupied)

    if occupied:
        if slot_number not in active_sessions:
            active_sessions[slot_number] = now
            print("Entry time stored")

    else:
        if slot_number in active_sessions:
            entry_time = active_sessions[slot_number]
            duration = (now - entry_time).total_seconds()

            print("Duration:", duration)

            if duration > 3:
                print("Logging session")

                # 🔥 FIND LATEST BOOKING FOR THIS SLOT
                booking = db.query(Booking)\
                    .filter(Booking.slot_number == slot_number)\
                    .order_by(Booking.created_at.desc())\
                    .first()

                print("Found booking:", booking)

                booking_id = booking.id if booking else None

                new_session = ParkingSession(
                    slot_number=slot_number,
                    booking_id=booking_id,   # 👈 IMPORTANT
                    entry_time=entry_time,
                    exit_time=now,
                    duration_seconds=int(duration)
                )

                db.add(new_session)
                db.commit()

            del active_sessions[slot_number]

    db.close()
    return {"message": "updated"}

@app.get("/status")
def get_status():
    db: Session = SessionLocal()

    slots ={
        1: False,
        2: False,
        3: False
    }

    events= db.query(ParkingEvent).order_by(ParkingEvent.timestamp.desc()).all()
    
    for event in events:
        if event.slot_number in slots and slots[event.slot_number] is False:
            slots[event.slot_number] = event.is_occupied

    db.close()
    return [
        {"slot_number" : slot, "is_occupied": status}
        for slot, status in slots.items()
    ]
@app.post("/book")
def create_booking(slot_number: int, level: int, booking_time: str):
    db: Session = SessionLocal()

    new_booking = Booking(
        slot_number=slot_number,
        level=level,
        booking_time=booking_time
    )

    db.add(new_booking)
    db.commit()
    db.refresh(new_booking)
    db.close()

    return new_booking
@app.get("/analytics")
def get_analytics():
    db: Session = SessionLocal()

    sessions = db.query(ParkingSession).all()

    total_sessions = len(sessions)
    total_duration = sum(s.duration_seconds for s in sessions if s.duration_seconds)

    # Example pricing: ₹10 per minute
    total_revenue = (total_duration / 60) * 10

    avg_duration = (total_duration / total_sessions) if total_sessions > 0 else 0

    db.close()

    return {
        "total_sessions": total_sessions,
        "total_duration_seconds": total_duration,
        "average_duration_seconds": avg_duration,
        "total_revenue": round(total_revenue, 2)
    }