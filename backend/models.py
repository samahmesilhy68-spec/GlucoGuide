from sqlalchemy import Column, Integer, Float, String, DateTime
from datetime import datetime

from database import Base


class Patient(Base):
    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, index=True)

    patient_id = Column(String, unique=True)

    age = Column(Integer)
    gender = Column(String)

    bmi = Column(Float)
    hba1c = Column(Float)

    glucose_fasting = Column(Float)
    glucose_postprandial = Column(Float)

    cholesterol_total = Column(Float)
    systolic_bp = Column(Float)

    family_history_diabetes = Column(Integer)
    physical_activity_minutes_per_week = Column(Integer)

    insulin_level = Column(Float)

    prediction = Column(String)
    confidence = Column(Float)

    created_at = Column(DateTime, default=datetime.utcnow)