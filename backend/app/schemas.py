from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class GuestSessionCreate(BaseModel):
    nickname: str = Field(min_length=2, max_length=80)


class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    nickname: str
    planned_vote_time: str | None
    pledge_completed: bool
    created_at: datetime


class PlanCreate(BaseModel):
    user_id: int
    planned_vote_time: str = Field(min_length=2, max_length=120)
    pledge_completed: bool = True


class PlanResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    planned_vote_time: str | None
    pledge_completed: bool


class ContactCreate(BaseModel):
    user_id: int
    first_name: str = Field(min_length=1, max_length=80)
    relation_type: str = Field(min_length=2, max_length=40)
    status: str = Field(default="planned", min_length=2, max_length=40)


class ContactUpdate(BaseModel):
    first_name: str | None = Field(default=None, min_length=1, max_length=80)
    relation_type: str | None = Field(default=None, min_length=2, max_length=40)
    status: str | None = Field(default=None, min_length=2, max_length=40)


class ContactResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    first_name: str
    relation_type: str
    status: str
    created_at: datetime


class MessageGenerateRequest(BaseModel):
    user_id: int
    contact_name: str = Field(min_length=1, max_length=80)
    relation_type: str = Field(min_length=2, max_length=40)
    channel: str = Field(min_length=2, max_length=40)
    tone: str = Field(default="baratsagos", min_length=2, max_length=40)


class MessageGenerateResponse(BaseModel):
    channel: str
    message: str


class DashboardResponse(BaseModel):
    user: UserResponse
    contacts_total: int
    contacts_completed: int
    planned_vote_time: str | None
    pledge_completed: bool
    estimated_chain_size: int
