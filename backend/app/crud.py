from sqlalchemy import select
from sqlalchemy.orm import Session

from app import models, schemas


def create_guest_session(db: Session, payload: schemas.GuestSessionCreate) -> models.User:
    user = models.User(nickname=payload.nickname, pledge_completed=False)
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def get_user(db: Session, user_id: int) -> models.User | None:
    return db.get(models.User, user_id)


def update_plan(db: Session, payload: schemas.PlanCreate) -> models.User | None:
    user = get_user(db, payload.user_id)
    if not user:
        return None

    user.planned_vote_time = payload.planned_vote_time
    user.pledge_completed = payload.pledge_completed
    db.commit()
    db.refresh(user)
    return user


def create_contact(db: Session, payload: schemas.ContactCreate) -> models.Contact:
    contact = models.Contact(
        user_id=payload.user_id,
        first_name=payload.first_name,
        relation_type=payload.relation_type,
        status=payload.status,
    )
    db.add(contact)
    db.commit()
    db.refresh(contact)
    return contact


def list_contacts(db: Session, user_id: int | None = None) -> list[models.Contact]:
    statement = select(models.Contact).order_by(models.Contact.created_at.asc())
    if user_id is not None:
        statement = statement.where(models.Contact.user_id == user_id)
    return list(db.scalars(statement).all())


def update_contact(db: Session, contact_id: int, payload: schemas.ContactUpdate) -> models.Contact | None:
    contact = db.get(models.Contact, contact_id)
    if not contact:
        return None

    if payload.first_name is not None:
        contact.first_name = payload.first_name
    if payload.relation_type is not None:
        contact.relation_type = payload.relation_type
    if payload.status is not None:
        contact.status = payload.status

    db.commit()
    db.refresh(contact)
    return contact


def create_message_log(
    db: Session, user_id: int, channel: str, prompt: str, generated_text: str
) -> models.MessageLog:
    message_log = models.MessageLog(
        user_id=user_id,
        channel=channel,
        prompt=prompt,
        generated_text=generated_text,
    )
    db.add(message_log)
    db.commit()
    db.refresh(message_log)
    return message_log
