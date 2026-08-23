from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware

import traceback
import tempfile
import os

from database import engine, SessionLocal
from models import Base, Patient
from schemas import PredictionRequest, ChatRequest
from predict import predict_diabetes
from rag import RAGSystem

from ocr import extract_text
from ocr_parser import extract_lab_results


# ==========================================================
# Create Tables
# ==========================================================

Base.metadata.create_all(bind=engine)


# ==========================================================
# FastAPI
# ==========================================================

app = FastAPI(
    title="GlucoGuide API",
    description="AI-Based Diabetes Prediction API",
    version="1.0.0",
)


# ==========================================================
# CORS
# ==========================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==========================================================
# Load RAG
# ==========================================================

rag_system = RAGSystem()
rag_system.load()

print("Initialized:", rag_system.is_initialized)
print("Chunks:", len(rag_system.chunks))


# ==========================================================
# Home
# ==========================================================

@app.get("/")
def home():
    return {
        "message": "Welcome to GlucoGuide API",
        "status": "Running Successfully"
    }


# ==========================================================
# Prediction
# ==========================================================

@app.post("/predict")
def predict(request: PredictionRequest):
    return predict_diabetes(request)


# ==========================================================
# OCR - Upload Medical Analysis
# ==========================================================

@app.post("/ocr")
async def ocr_analysis(file: UploadFile = File(...)):

    temp_path = None

    try:

        # --------------------------------------------------
        # Validate uploaded file
        # --------------------------------------------------

        allowed_types = {
            "image/jpeg",
            "image/jpg",
            "image/png",
            "image/webp",
        }

        if file.content_type not in allowed_types:
            return {
                "success": False,
                "error": (
                    "Invalid file type. "
                    "Please upload a JPG, JPEG, PNG, or WEBP image."
                )
            }

        # --------------------------------------------------
        # Create temporary file
        # --------------------------------------------------

        suffix = os.path.splitext(file.filename or "")[1]

        if not suffix:
            suffix = ".jpg"

        with tempfile.NamedTemporaryFile(
            delete=False,
            suffix=suffix
        ) as temp_file:

            temp_path = temp_file.name

            file_bytes = await file.read()

            temp_file.write(file_bytes)

        # --------------------------------------------------
        # Run OCR
        # --------------------------------------------------

        raw_text = extract_text(temp_path)

        # --------------------------------------------------
        # Extract only model-related laboratory values
        # --------------------------------------------------

        lab_results = extract_lab_results(raw_text)

        # --------------------------------------------------
        # Return OCR result
        # --------------------------------------------------

        return {
            "success": True,
            "filename": file.filename,
            "lab_results": lab_results,
            "raw_text": raw_text,
        }

    except Exception as e:

        traceback.print_exc()

        return {
            "success": False,
            "error": str(e),
        }

    finally:

        # --------------------------------------------------
        # Delete temporary image
        # --------------------------------------------------

        if temp_path and os.path.exists(temp_path):

            try:
                os.remove(temp_path)

            except Exception:
                pass


# ==========================================================
# Patients
# ==========================================================

@app.get("/patients")
def get_patients():

    db = SessionLocal()

    try:

        patients = db.query(Patient).all()

        return [
            {
                "patient_id": p.patient_id,
                "age": p.age,
                "gender": p.gender,
                "bmi": p.bmi,
                "hba1c": p.hba1c,
                "prediction": p.prediction,
                "confidence": p.confidence,
                "created_at": p.created_at,
            }
            for p in patients
        ]

    finally:

        db.close()


# ==========================================================
# Chat
# ==========================================================

@app.post("/chat")
def chat(request: ChatRequest):

    db = SessionLocal()

    try:

        # --------------------------------------------------
        # Get latest patient prediction
        # --------------------------------------------------

        latest_patient = (
            db.query(Patient)
            .order_by(Patient.created_at.desc())
            .first()
        )

        # --------------------------------------------------
        # Build patient context
        # --------------------------------------------------

        if latest_patient:

            patient_context = f"""
Latest patient prediction:

- Patient ID: {latest_patient.patient_id}
- Age: {latest_patient.age}
- Gender: {latest_patient.gender}
- BMI: {latest_patient.bmi}
- HbA1c: {latest_patient.hba1c}
- Fasting glucose: {latest_patient.glucose_fasting}
- Postprandial glucose: {latest_patient.glucose_postprandial}
- Total cholesterol: {latest_patient.cholesterol_total}
- Systolic blood pressure: {latest_patient.systolic_bp}
- Family history of diabetes: {latest_patient.family_history_diabetes}
- Physical activity per week: {latest_patient.physical_activity_minutes_per_week}
- Insulin level: {latest_patient.insulin_level}
- Prediction: {latest_patient.prediction}
- Confidence: {latest_patient.confidence}%
"""

        else:

            patient_context = """
No patient prediction is available yet.

Answer the question using the provided medical knowledge only.
"""

        # --------------------------------------------------
        # Combine patient context + question
        # --------------------------------------------------

        enhanced_question = f"""
Patient context:

{patient_context}

User question:

{request.question}

Instructions:

Use the patient's latest prediction and available clinical
information when it is relevant to the question.

Do not invent patient information.

If the question is unrelated to the patient's condition,
answer normally using the available medical knowledge.
"""

        return rag_system.generate(enhanced_question)

    except Exception as e:

        traceback.print_exc()

        return {
            "error": str(e)
        }

    finally:

        db.close()


# ==========================================================
# Analytics
# ==========================================================

@app.get("/analytics")
def analytics():

    db = SessionLocal()

    try:
        patients = db.query(Patient).all()

        total = len(patients)

        # -----------------------------------------
        # Prediction counts
        # -----------------------------------------

        prediction_counts = {
            "No Diabetes": 0,
            "Pre-Diabetes": 0,
            "Type 1": 0,
            "Type 2": 0,
            "Gestational": 0,
        }

        for p in patients:
            prediction = str(p.prediction or "").strip()

            # Normalize prediction names
            prediction_lower = prediction.lower()

            if prediction_lower == "no diabetes":
                prediction_counts["No Diabetes"] += 1

            elif prediction_lower in ["pre-diabetes", "pre diabetes", "prediabetes"]:
                prediction_counts["Pre-Diabetes"] += 1

            elif prediction_lower == "type 1":
                prediction_counts["Type 1"] += 1

            elif prediction_lower == "type 2":
                prediction_counts["Type 2"] += 1

            elif prediction_lower == "gestational":
                prediction_counts["Gestational"] += 1


        # -----------------------------------------
        # Basic statistics
        # -----------------------------------------

        negative = prediction_counts["No Diabetes"]

        positive = (
            prediction_counts["Pre-Diabetes"]
            + prediction_counts["Type 1"]
            + prediction_counts["Type 2"]
            + prediction_counts["Gestational"]
        )

        high_risk = (
            prediction_counts["Type 1"]
            + prediction_counts["Type 2"]
            + prediction_counts["Gestational"]
        )


        # -----------------------------------------
        # Prediction Breakdown
        # -----------------------------------------

        prediction_breakdown = [
            {
                "name": "No Diabetes",
                "value": prediction_counts["No Diabetes"]
            },
            {
                "name": "Pre-Diabetes",
                "value": prediction_counts["Pre-Diabetes"]
            },
            {
                "name": "Type 2 Diabetes",
                "value": prediction_counts["Type 2"]
            },
            {
                "name": "Type 1 Diabetes",
                "value": prediction_counts["Type 1"]
            },
            {
                "name": "Gestational Diabetes",
                "value": prediction_counts["Gestational"]
            },
        ]


        # -----------------------------------------
        # Risk Distribution
        # -----------------------------------------

        risk_distribution = [
            {
                "name": "Low",
                "value": prediction_counts["No Diabetes"]
            },
            {
                "name": "Moderate",
                "value": prediction_counts["Pre-Diabetes"]
            },
            {
                "name": "High",
                "value": high_risk
            },
        ]


        # -----------------------------------------
        # HbA1c Bands
        # -----------------------------------------

        hba1c_bands = [
            {
                "name": "< 5.7 (Normal)",
                "value": 0
            },
            {
                "name": "5.7–6.4 (Pre)",
                "value": 0
            },
            {
                "name": "6.5–8.0",
                "value": 0
            },
            {
                "name": "> 8.0 (High)",
                "value": 0
            },
        ]

        for p in patients:

            if p.hba1c is None:
                continue

            hba1c = float(p.hba1c)

            if hba1c < 5.7:
                hba1c_bands[0]["value"] += 1

            elif hba1c < 6.5:
                hba1c_bands[1]["value"] += 1

            elif hba1c <= 8.0:
                hba1c_bands[2]["value"] += 1

            else:
                hba1c_bands[3]["value"] += 1


        # -----------------------------------------
        # Response
        # -----------------------------------------

        return {
            "totalPatients": total,

            "positiveCases": positive,

            "negativeCases": negative,

            "highRisk": high_risk,

            "riskDistribution": risk_distribution,

            "predictionBreakdown": prediction_breakdown,

            "glucoseTrend": [],

            "hba1cBands": hba1c_bands,
        }

    finally:
        db.close()


# ==========================================================
# Reports
# ==========================================================

@app.get("/reports")
def reports():

    return []


# ==========================================================
# Run
# ==========================================================

if __name__ == "__main__":

    import uvicorn

    uvicorn.run(
        "app:app",
        host="127.0.0.1",
        port=8000,
        reload=True
    )