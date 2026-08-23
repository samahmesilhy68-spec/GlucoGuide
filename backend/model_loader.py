from pathlib import Path
import joblib

BASE_DIR = Path(__file__).resolve().parent

MODELS_DIR = BASE_DIR / "saved_models"

model = joblib.load(MODELS_DIR / "xgb_model.pkl")

preprocessor = joblib.load(MODELS_DIR / "preprocessor.pkl")

label_encoder = joblib.load(MODELS_DIR / "label_encoder.pkl")

print("✅ Model Loaded")