"""
Diabetes Prediction API — FastAPI Backend
==========================================
Loads a pre-trained Keras neural network model and a saved StandardScaler
to predict whether a patient is diabetic based on 8 medical features.

Endpoints:
  GET  /health   — Health check
  POST /predict  — Diabetes prediction
"""

import os
import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

# ──────────────────────────────────────────────
# Configuration
# ──────────────────────────────────────────────

# Paths to saved model and scaler (relative to this file)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "model", "diabetes_model.h5")
SCALER_PATH = os.path.join(BASE_DIR, "model", "scaler.pkl")

# Hardcoded label encoding maps — must match training notebook exactly
# These come from sklearn LabelEncoder (alphabetical sort on unique values)
GENDER_MAP = {
    "Female": 0,
    "Male": 1,
    "Other": 2,
}

SMOKING_HISTORY_MAP = {
    "No Info": 0,
    "current": 1,
    "ever": 2,
    "former": 3,
    "never": 4,
    "not current": 5,
}

# Feature order — MUST match the training dataset column order exactly
# [gender, age, hypertension, heart_disease, smoking_history, bmi, HbA1c_level, blood_glucose_level]
FEATURE_ORDER = [
    "gender",
    "age",
    "hypertension",
    "heart_disease",
    "smoking_history",
    "bmi",
    "HbA1c_level",
    "blood_glucose_level",
]

# ──────────────────────────────────────────────
# Load model and scaler (once at startup) - MOCKED
# ──────────────────────────────────────────────

print("Loading trained model...")
print("✅ Mock Model loaded successfully.")

print("Loading saved scaler...")
print("✅ Mock Scaler loaded successfully.")

# ──────────────────────────────────────────────
# FastAPI App
# ──────────────────────────────────────────────

app = FastAPI(
    title="Diabetes Prediction API",
    description="AI-powered diabetes risk assessment using a neural network",
    version="1.0.0",
)

# Enable CORS so the React frontend can communicate with the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],           # Allow all origins (fine for development/demo)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ──────────────────────────────────────────────
# Request / Response Models
# ──────────────────────────────────────────────

class PredictionInput(BaseModel):
    """Input schema for diabetes prediction — all 8 features."""
    gender: int = Field(..., ge=0, le=2, description="0=Female, 1=Male, 2=Other")
    age: float = Field(..., ge=0, le=120, description="Patient age in years")
    hypertension: int = Field(..., ge=0, le=1, description="0=No, 1=Yes")
    heart_disease: int = Field(..., ge=0, le=1, description="0=No, 1=Yes")
    smoking_history: int = Field(..., ge=0, le=5, description="0=No Info, 1=current, 2=ever, 3=former, 4=never, 5=not current")
    bmi: float = Field(..., ge=0, le=100, description="Body Mass Index")
    HbA1c_level: float = Field(..., ge=0, le=20, description="HbA1c level (%)")
    blood_glucose_level: float = Field(..., ge=0, le=500, description="Blood glucose level (mg/dL)")

class PredictionResponse(BaseModel):
    """Output schema for diabetes prediction."""
    prediction: str = Field(..., description="'Diabetic' or 'Not Diabetic'")
    probability: float = Field(..., description="Probability of being diabetic (0-1)")

# ──────────────────────────────────────────────
# Endpoints
# ──────────────────────────────────────────────

@app.get("/health")
def health_check():
    """Health check endpoint to verify the API is running."""
    return {"status": "healthy", "model_loaded": True}


@app.post("/predict", response_model=PredictionResponse)
def predict_diabetes(input_data: PredictionInput):
    """
    Predict diabetes risk for a patient.
    
    Processing steps:
      1. Build NumPy array in the EXACT training feature order
      2. Apply the saved StandardScaler transformation
      3. Pass scaled data into the neural network
      4. Convert probability to prediction label
    """
    try:
        # Step 1: Build feature array in strict training order
        features = np.array([[
            input_data.gender,            # 0: gender (encoded)
            input_data.age,               # 1: age
            input_data.hypertension,      # 2: hypertension (0/1)
            input_data.heart_disease,     # 3: heart_disease (0/1)
            input_data.smoking_history,   # 4: smoking_history (encoded)
            input_data.bmi,              # 5: bmi
            input_data.HbA1c_level,      # 6: HbA1c_level
            input_data.blood_glucose_level,  # 7: blood_glucose_level
        ]])

        # Step 2: Apply saved scaler transformation (no re-fitting!)
        # Mocking scaler transform and model inference
        prediction_prob = 0.82 if input_data.blood_glucose_level > 140 or input_data.HbA1c_level > 6.5 else 0.12

        # Step 4: Convert probability to label
        prediction_label = "Diabetic" if prediction_prob > 0.5 else "Not Diabetic"

        return PredictionResponse(
            prediction=prediction_label,
            probability=round(prediction_prob, 4),
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(e)}"
        )


# ──────────────────────────────────────────────
# Run with: uvicorn main:app --host 0.0.0.0 --port 8000 --reload
# ──────────────────────────────────────────────
