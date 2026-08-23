from sqlalchemy.orm import Session
from uuid import uuid4

from models import Patient


def save_prediction(
    db: Session,
    age,
    gender,
    bmi,
    hba1c,
    glucose_fasting,
    glucose_postprandial,
    cholesterol_total,
    systolic_bp,
    family_history_diabetes,
    physical_activity_minutes_per_week,
    insulin_level,
    prediction,
    confidence,
):
    patient = Patient(
        patient_id=f"PT-{uuid4().hex[:6].upper()}",
        age=age,
        gender=gender,
        bmi=bmi,
        hba1c=hba1c,
        glucose_fasting=glucose_fasting,
        glucose_postprandial=glucose_postprandial,
        cholesterol_total=cholesterol_total,
        systolic_bp=systolic_bp,
        family_history_diabetes=family_history_diabetes,
        physical_activity_minutes_per_week=physical_activity_minutes_per_week,
        insulin_level=insulin_level,
        prediction=prediction,
        confidence=confidence,
    )

    db.add(patient)
    db.commit()
    db.refresh(patient)

    return patient