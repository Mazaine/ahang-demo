from fastapi import Depends, FastAPI, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.exc import OperationalError
from sqlalchemy.orm import Session
import time

from app import crud, schemas, services
from app.database import Base, engine, get_db


app = FastAPI(title="3 ember API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def wait_for_db(max_retries: int = 10, delay: int = 2):
    for attempt in range(max_retries):
        try:
            with engine.connect() as connection:
                connection.execute(text("SELECT 1"))
            print("[DB] Database is ready.")
            return
        except OperationalError:
            print(f"[DB] Database not ready yet... retry {attempt + 1}/{max_retries}")
            time.sleep(delay)

    raise RuntimeError("Database is not available after multiple retries.")


@app.on_event("startup")
def on_startup():
    wait_for_db()
    Base.metadata.create_all(bind=engine)


@app.get("/health")
def healthcheck():
    return {"status": "ok"}


@app.post("/session/guest", response_model=schemas.UserResponse, status_code=status.HTTP_201_CREATED)
def create_guest_session(payload: schemas.GuestSessionCreate, db: Session = Depends(get_db)):
    return crud.create_guest_session(db, payload)


@app.get("/session/me", response_model=schemas.UserResponse)
def get_session_me(user_id: int = Query(...), db: Session = Depends(get_db)):
    user = crud.get_user(db, user_id)
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return user


@app.post("/plans", response_model=schemas.PlanResponse, status_code=status.HTTP_201_CREATED)
def create_plan(payload: schemas.PlanCreate, db: Session = Depends(get_db)):
    user = crud.update_plan(db, payload)
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return user


@app.get("/plans/me", response_model=schemas.PlanResponse)
def get_plan_me(user_id: int = Query(...), db: Session = Depends(get_db)):
    user = crud.get_user(db, user_id)
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return user


@app.post("/contacts", response_model=schemas.ContactResponse, status_code=status.HTTP_201_CREATED)
def create_contact(payload: schemas.ContactCreate, db: Session = Depends(get_db)):
    user = crud.get_user(db, payload.user_id)
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return crud.create_contact(db, payload)


@app.get("/contacts", response_model=list[schemas.ContactResponse])
def get_contacts(user_id: int | None = Query(default=None), db: Session = Depends(get_db)):
    return crud.list_contacts(db, user_id)


@app.patch("/contacts/{contact_id}", response_model=schemas.ContactResponse)
def patch_contact(contact_id: int, payload: schemas.ContactUpdate, db: Session = Depends(get_db)):
    contact = crud.update_contact(db, contact_id, payload)
    if not contact:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Contact not found")
    return contact


@app.post("/messages/generate", response_model=schemas.MessageGenerateResponse)
def generate_message(payload: schemas.MessageGenerateRequest, db: Session = Depends(get_db)):
    user = crud.get_user(db, payload.user_id)
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

    generated_message = services.generate_message(payload)
    crud.create_message_log(
        db,
        user_id=payload.user_id,
        channel=payload.channel,
        prompt=f"{payload.contact_name}:{payload.relation_type}:{payload.tone}",
        generated_text=generated_message,
    )
    return {"channel": payload.channel, "message": generated_message}


@app.get("/dashboard/me", response_model=schemas.DashboardResponse)
def get_dashboard(user_id: int = Query(...), db: Session = Depends(get_db)):
    user = crud.get_user(db, user_id)
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

    contacts = crud.list_contacts(db, user_id=user_id)
    completed_statuses = {"reminded", "promised", "igerte", "emlekeztetve", "ígérte", "emlékeztetve"}
    contacts_completed = sum(1 for contact in contacts if contact.status in completed_statuses)

    return {
        "user": user,
        "contacts_total": len(contacts),
        "contacts_completed": contacts_completed,
        "planned_vote_time": user.planned_vote_time,
        "pledge_completed": user.pledge_completed,
        "estimated_chain_size": max(1, len(contacts) * 3),
    }
