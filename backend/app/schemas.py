from typing import List, Optional
from pydantic import BaseModel, EmailStr, Field

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenResponse(Token):
    role: str

class TokenData(BaseModel):
    email: Optional[str] = None
    role: Optional[str] = None

class UserBase(BaseModel):
    email: EmailStr
    name: str
    role: str

class UserCreate(UserBase):
    password: str

class UserOut(UserBase):
    profile: dict

class AssignmentCreate(BaseModel):
    title: str
    description: str
    subject: str
    deadline: str
    total_marks: int

class Assignment(BaseModel):
    id: str = Field(..., alias="_id")
    title: str
    description: str
    subject: str
    deadline: str
    total_marks: int
    status: str
    created_by: str
    priority: int
    submitted_by: List[str] = []

    class Config:
        allow_population_by_field_name = True

class QuizCreate(BaseModel):
    title: str
    subject: str
    duration_minutes: int
    questions: List[dict]

class Quiz(BaseModel):
    id: str = Field(..., alias="_id")
    title: str
    subject: str
    duration_minutes: int
    questions: List[dict]
    created_by: str

    class Config:
        allow_population_by_field_name = True

class MaterialCreate(BaseModel):
    title: str
    subject: str
    description: Optional[str] = None
    url: Optional[str] = None

class Notification(BaseModel):
    id: str = Field(..., alias="_id")
    title: str
    message: str
    priority: int
    category: str
    timestamp: str

    class Config:
        allow_population_by_field_name = True

class AIMessage(BaseModel):
    prompt: str

class AnalyticsQuery(BaseModel):
    user_email: str
    role: str

class GraphTopicRequest(BaseModel):
    topics: List[str]
    dependencies: List[tuple]
