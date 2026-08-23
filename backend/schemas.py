from pydantic import BaseModel

# ==========================
# Prediction
# ==========================

class PredictionRequest(BaseModel):
    age: int
    gender: str
    bmi: float
    hba1c: float
    glucose_fasting: float
    glucose_postprandial: float
    cholesterol_total: float
    systolic_bp: float
    family_history_diabetes: int
    physical_activity_minutes_per_week: int
    insulin_level: float


# ==========================
# Chat
# ==========================

class ChatRequest(BaseModel):
    question: str


class ChatResponse(BaseModel):
    answer: str
    