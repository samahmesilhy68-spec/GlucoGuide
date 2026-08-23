# ==========================================================
# Prediction Function
# ==========================================================

from database import SessionLocal
from crud import save_prediction

import pandas as pd

from model_loader import model, preprocessor, label_encoder


def predict_diabetes(data):

    # ======================================================
    # Convert Request to Dictionary
    # ======================================================

    input_data = {
        "age": data.age,
        "gender": data.gender,
        "bmi": data.bmi,
        "hba1c": data.hba1c,
        "glucose_fasting": data.glucose_fasting,
        "glucose_postprandial": data.glucose_postprandial,
        "cholesterol_total": data.cholesterol_total,
        "systolic_bp": data.systolic_bp,
        "family_history_diabetes": data.family_history_diabetes,
        "physical_activity_minutes_per_week": data.physical_activity_minutes_per_week,
        "insulin_level": data.insulin_level,
    }

    # ======================================================
    # Convert to DataFrame
    # ======================================================

    df = pd.DataFrame([input_data])

    # ======================================================
    # Preprocess
    # ======================================================

    transformed = preprocessor.transform(df)

    # ======================================================
    # Prediction
    # ======================================================

    prediction = model.predict(transformed)[0]
    probabilities = model.predict_proba(transformed)[0]

    confidence= float(probabilities.max() * 100)
    stage = label_encoder.inverse_transform([prediction])[0]
    stage = str(stage).strip().lower()

    print("PREDICTION:", prediction)
    print("STAGE:", stage)
    print("CLASSES:", label_encoder.classes_)

    # ======================================================
    # Risk Level
    # ======================================================

    if stage == "no diabetes":
      risk_level = "Low"

    elif stage == "pre-diabetes":
      risk_level = "Moderate"

    elif stage in ["gestational", "type 1", "type 2"]:
      risk_level = "High"

    else:
      risk_level = "Unknown"
    # ======================================================
    # Explanation
    # ======================================================

    explanations = {
        "No Diabetes":
            "The patient's measurements are within the normal range and do not indicate diabetes.",

        "Pre-Diabetes":
            "The patient's measurements suggest impaired glucose regulation consistent with pre-diabetes.",

        "Gestational Diabetes":
            "The patient's measurements are consistent with gestational diabetes and require obstetric follow-up.",

        "Type 1 Diabetes":
            "The patient's measurements are most consistent with Type 1 Diabetes.",

        "Type 2 Diabetes":
            "The patient's measurements are most consistent with Type 2 Diabetes."
    }

    explanation = explanations.get(
        stage,
        "No explanation available."
    )

    # ======================================================
    # Recommendation
    # ======================================================

    recommendations = {
        "No Diabetes":
            "Maintain a healthy lifestyle with regular exercise and a balanced diet.",

        "Pre-Diabetes":
            "Increase physical activity, improve diet, and repeat HbA1c testing within 3 to 6 months.",

        "Gestational Diabetes":
            "Consult your obstetrician and monitor blood glucose regularly during pregnancy.",

        "Type 1 Diabetes":
            "Consult an endocrinologist immediately for insulin therapy and long-term management.",

        "Type 2 Diabetes":
            "Consult an endocrinologist to begin an individualized diabetes management plan."
    }

    recommendation = recommendations.get(
        stage,
        "Consult your physician."
    )

    # ======================================================
    # Save Prediction
    # ======================================================

    db = SessionLocal()

    try:
        save_prediction(
            db=db,
            age=data.age,
            gender=data.gender,
            bmi=data.bmi,
            hba1c=data.hba1c,
            glucose_fasting=data.glucose_fasting,
            glucose_postprandial=data.glucose_postprandial,
            cholesterol_total=data.cholesterol_total,
            systolic_bp=data.systolic_bp,
            family_history_diabetes=data.family_history_diabetes,
            physical_activity_minutes_per_week=data.physical_activity_minutes_per_week,
            insulin_level=data.insulin_level,
            prediction=stage,
            confidence=round(confidence, 2),
        )

    finally:
        db.close()

    # ======================================================
    # Return Result
    # ======================================================

    return {
        "prediction": stage,
        "confidence": round(confidence, 2),
        "risk_level": risk_level,
        "explanation": explanation,
        "recommendation": recommendation,
    }