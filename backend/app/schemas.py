from pydantic import BaseModel
from typing import Optional


# -------- USER SCHEMAS --------

class UserCreate(BaseModel):
    username: str
    email: str
    password: str


class UserLogin(BaseModel):
    email: str
    password: str


# -------- TASK SCHEMAS --------

class TaskCreate(BaseModel):
    title: str
    description: Optional[str] = None
    completed:bool=False


class TaskResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    completed: bool = False

    class Config:
        from_attributes = True