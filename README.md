# 🩺 GlucoGuide

## AI-Powered Diabetes Risk Assessment & Clinical Decision Support System

GlucoGuide is an AI-powered web-based healthcare platform designed to support preliminary diabetes risk assessment and assist healthcare professionals in reviewing patient data.

The system combines Machine Learning, Optical Character Recognition (OCR), and modern web technologies to provide an integrated workflow for collecting patient information, extracting medical data, predicting diabetes-related outcomes, and presenting the results through an intuitive clinical dashboard.

## 🎯 Project Overview

Diabetes is a major global health concern, and early identification of individuals at risk can support timely intervention and better health awareness.

GlucoGuide addresses this challenge by providing a digital platform where patient demographic, clinical, and lifestyle information can be analyzed using a trained Machine Learning model.

The platform also includes an OCR module that allows medical reports to be uploaded as images and automatically processed to extract relevant laboratory values, reducing manual data entry and improving the efficiency of the assessment process.

## ✨ Key Features

### 🤖 AI-Based Diabetes Prediction

GlucoGuide uses a trained Machine Learning classification model to analyze patient information and generate a diabetes-related prediction.

Supported outcomes include:

- No Diabetes
- Pre-Diabetes
- Type 1 Diabetes
- Type 2 Diabetes
- Gestational Diabetes

The system also provides a model confidence score and an interpreted risk level.

### 👤 Patient Assessment

The system provides a structured multi-step patient assessment form that collects relevant information, including:

- Age
- Gender
- Height
- Weight
- BMI
- HbA1c
- Fasting Blood Glucose
- Postprandial Blood Glucose
- Total Cholesterol
- Systolic Blood Pressure
- Insulin Level
- Family History of Diabetes
- Physical Activity
- Medical History

BMI is automatically calculated from the patient's height and weight.

### 📄 OCR Medical Report Extraction

GlucoGuide includes an Optical Character Recognition (OCR) module that allows users to upload medical report images.

The OCR workflow is designed to:

1. Receive the uploaded medical report.
2. Extract text from the image.
3. Identify relevant laboratory values.
4. Process the extracted information.
5. Use the values as part of the diabetes risk assessment.

This helps reduce manual data entry and improves the overall assessment workflow.

### 📊 Doctor Dashboard

The Doctor Dashboard provides an overview of the patient population and prediction results.

It includes:

- Total Patients
- Healthy Patients
- Pre-Diabetes Cases
- Type 1 Diabetes Cases
- Type 2 Diabetes Cases
- High-Risk Patients
- Prediction Distribution
- Patient Age Distribution
- HbA1c Distribution
- Patient Records
- Clinical Patient Details

The dashboard is connected to the backend and retrieves patient and analytics data from the database.

### 💬 AI Medical Assistant

GlucoGuide also provides an AI-powered medical assistant interface designed to support users with healthcare-related information and interaction.

## 🔄 System Workflow

### Patient Assessment Workflow

```text
Patient Information
        ↓
Clinical Measurements
        ↓
Medical History
        ↓
Data Validation
        ↓
Data Preprocessing
        ↓
Machine Learning Model
        ↓
Prediction + Confidence
        ↓
Risk Level
        ↓
AI Medical Report

### 📄 OCR Medical Report Extraction

GlucoGuide includes an Optical Character Recognition (OCR) module that allows users to upload medical report images and automatically extract relevant medical information.

The OCR workflow is:

```text
Medical Report Image
        ↓
OCR Processing
        ↓
Text Extraction
        ↓
Medical Data Extraction
        ↓
Patient Assessment
        ↓
Machine Learning Prediction

## 📊 Doctor Dashboard

The Doctor Dashboard provides healthcare professionals with an overview of patient records and prediction results.

It displays:

Total Patients
Healthy Patients
Pre-Diabetes Cases
Type 1 Diabetes Cases
Type 2 Diabetes Cases
High-Risk Patients
Prediction Distribution
Age Distribution
HbA1c Distribution
Recent Patient Records
Patient Clinical Details

The dashboard retrieves patient and analytics data from the backend through REST API endpoints.

## 💬 AI Medical Assistant

GlucoGuide also provides an AI-powered medical assistant that allows users to interact with the system and receive healthcare-related information through a conversational interface.

## 🔄 System Workflow

The complete GlucoGuide workflow can be summarized as:

Patient Information
        ↓
Clinical Measurements
        ↓
Medical History
        ↓
Data Validation
        ↓
Data Preprocessing
        ↓
Machine Learning Model
        ↓
Prediction + Confidence
        ↓
Risk Level
        ↓
AI Medical Report

For medical reports:

Medical Report Image
        ↓
OCR
        ↓
Extracted Text
        ↓
Relevant Medical Values
        ↓
Patient Assessment
        ↓
Machine Learning Prediction

For the clinical dashboard:

Patient Assessment
        ↓
Prediction API
        ↓
Database
        ↓
Analytics API
        ↓
Doctor Dashboard

## 🏗️ System Architecture

GlucoGuide consists of a React-based frontend and a Python FastAPI backend connected to the Machine Learning model, OCR module, and database.

                         GlucoGuide
                             │
              ┌──────────────┴──────────────┐
              │                             │
          Frontend                       Backend
              │                             │
       React / TypeScript                FastAPI
              │                             │
              │                  ┌──────────┼──────────┐
              │                  │          │          │
              │              ML Model      OCR      Database
              │                  │          │          │
              └──────── REST API ─┴──────────┴──────────┘
🖥️ Frontend

The frontend provides the main user interface for patient assessment, prediction results, medical reports, and the doctor dashboard.

Technologies
React
TypeScript
Vite
Tailwind CSS
Framer Motion
React Router
React Hook Form
⚙️ Backend

The backend provides the REST API responsible for patient data management, Machine Learning predictions, analytics, OCR processing, and AI assistant functionality.

Technologies
Python
FastAPI
Pandas
Scikit-learn
XGBoost
SQLAlchemy
SQLite
Pytesseract
## 🧠 Machine Learning Pipeline

The prediction pipeline follows these steps:

Patient Input
     ↓
DataFrame Creation
     ↓
Preprocessing
     ↓
Feature Transformation
     ↓
Trained ML Model
     ↓
Prediction
     ↓
Prediction Probabilities
     ↓
Classification Result
     ↓
Risk Level

The system uses the trained Machine Learning model together with the corresponding preprocessing pipeline and label encoder to process incoming patient data consistently.

## 📡 Main API Endpoints
Prediction
POST /predict

Receives patient information and returns the Machine Learning prediction, confidence score, and risk level.

Patients
GET /patients

Retrieves stored patient prediction records.

Analytics
GET /analytics

Returns aggregated patient statistics used by the Doctor Dashboard.

AI Assistant
POST /chat

Handles communication with the AI medical assistant.

## 📁 Project Structure
Final_Project/
│
├── backend/
│   ├── app.py
│   ├── config.py
│   ├── crud.py
│   ├── database.py
│   ├── generator.py
│   ├── model_loader.py
│   ├── models.py
│   ├── ocr.py
│   ├── ocr_parser.py
│   ├── predict.py
│   ├── rag.py
│   ├── retrieval.py
│   ├── schemas.py
│   ├── requirements.txt
│   ├── models/
│   ├── saved_models/
│   ├── data/
│   └── utils/
│
├── Frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
│
└── README.md


## 🛡️ Medical Disclaimer

GlucoGuide is a preliminary diabetes risk assessment and clinical decision-support system.

The predictions generated by the system are intended to support awareness and clinical review. They are not a substitute for professional medical diagnosis, medical consultation, or clinical judgment.

Healthcare professionals should consider the patient's complete clinical history and appropriate medical tests before making medical decisions.

## 🎯 Project Objective

The main objective of GlucoGuide is to demonstrate how Artificial Intelligence, Machine Learning, OCR, and web technologies can be integrated into a unified healthcare platform.

The project aims to:

Simplify preliminary diabetes risk assessment.
Reduce manual medical data entry.
Extract useful information from medical reports.
Provide AI-based prediction and risk assessment.
Present patient information through an accessible clinical dashboard.
Demonstrate the practical application of AI in healthcare.


## 🔮 Future Improvements

 Potential future enhancements include:

-Improving model performance using larger and more diverse datasets.
-Enhancing medical report extraction.
-Supporting additional laboratory tests.
-Improving Machine Learning explainability.
-Integrating a cloud-based database.
-Adding secure authentication and role-based access.
-Deploying the system as a scalable cloud healthcare application.

## ⚠️ Important Note

This project is developed for educational and research purposes and demonstrates the integration of Artificial Intelligence technologies into a healthcare-oriented web application.