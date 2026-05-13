from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class CheckIn(BaseModel):
    appetite: int
    sleep: int
    pain: int
    mood: int
    energy: int
    notes: Optional[str] = None
    
class CheckInDB(CheckIn):
    id: int
    timestamp: datetime
    
class GuidanceResponse(BaseModel):
    status: str
    message: str
    explanation: str

class InsightsResponse(BaseModel):
    trends: list[dict]
    guidance: GuidanceResponse
    caregiver_wellness: str

class AskAIRequest(BaseModel):
    question: str

class AskAIResponse(BaseModel):
    answer: str
    confidence: int
