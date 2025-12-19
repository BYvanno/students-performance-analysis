from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import numpy as np
import os

app = FastAPI(title="Student Performance Prediction API")

# Load models
MODEL_DIR = os.path.join(os.path.dirname(__file__), "../models")
SCALER_PATH = os.path.join(MODEL_DIR, "scaler.joblib")
REGRESSOR_PATH = os.path.join(MODEL_DIR, "rf_regressor.joblib")
CLASSIFIER_PATH = os.path.join(MODEL_DIR, "log_classifier.joblib")

scaler = None
reg_model = None
cls_model = None

try:
    scaler = joblib.load(SCALER_PATH)
    reg_model = joblib.load(REGRESSOR_PATH)
    cls_model = joblib.load(CLASSIFIER_PATH)
    print("Models loaded successfully.")
except Exception as e:
    print(f"Error loading models: {e}")
    print("Ensure you have run the training script first.")

class StudentData(BaseModel):
    attendance_rate: float
    assignment_score: float
    quiz_score: float
    midterm_score: float
    study_hours: float
    previous_gpa: float

class PredictionResponse(BaseModel):
    predicted_final_score: float
    pass_probability: float
    risk_level: str

@app.get("/")
def read_root():
    return {"message": "Student Performance Prediction API is running"}

@app.post("/predict", response_model=PredictionResponse)
def predict_performance(data: StudentData):
    if not scaler or not reg_model or not cls_model:
        raise HTTPException(status_code=500, detail="Models not loaded")

    features = np.array([[
        data.attendance_rate,
        data.assignment_score,
        data.quiz_score,
        data.midterm_score,
        data.study_hours,
        data.previous_gpa
    ]])

    # Scale features
    features_scaled = scaler.transform(features)

    # Predict
    final_score = reg_model.predict(features_scaled)[0]
    pass_prob = cls_model.predict_proba(features_scaled)[0][1] # Probability of Class 1 (Pass)

    # Determine Risk Level
    # High Risk: Fail predicted or very low score
    # Medium Risk: Borderline
    # Low Risk: Good score
    
    # Simple logic based on predicted score and probability
    if final_score < 50 or pass_prob < 0.5:
        risk_level = "High"
    elif final_score < 70:
        risk_level = "Medium"
    else:
        risk_level = "Low"

    return {
        "predicted_final_score": round(final_score, 2),
        "pass_probability": round(pass_prob, 2),
        "risk_level": risk_level
    }
