# 🏥 DiabetesAI — Neural Network Prediction System

A full-stack AI-powered web application for diabetes prediction using a trained neural network model. Built with **FastAPI** (backend) and **React + Tailwind CSS** (frontend).

---

## 📐 System Architecture

```
┌──────────────────────────────────────────┐
│              User (Browser)              │
└──────────────────┬───────────────────────┘
                   │ HTTP
┌──────────────────▼───────────────────────┐
│          React Frontend (Vite)           │
│   • Patient data input form              │
│   • Prediction result display            │
│   • Probability risk bar                 │
│   Port: 5173                             │
└──────────────────┬───────────────────────┘
                   │ Axios (POST /predict)
┌──────────────────▼───────────────────────┐
│          FastAPI Backend                 │
│   • Input validation (Pydantic)          │
│   • StandardScaler transformation        │
│   • Neural network inference             │
│   Port: 8000                             │
├──────────────────────────────────────────┤
│  ┌─────────────┐    ┌─────────────────┐  │
│  │ scaler.pkl  │    │diabetes_model.h5│  │
│  │ (Saved      │    │ (Trained Keras  │  │
│  │  Scaler)    │    │  Sequential NN) │  │
│  └─────────────┘    └─────────────────┘  │
└──────────────────────────────────────────┘
```

---

## 🧠 Model Details

| Property         | Value                                    |
|------------------|------------------------------------------|
| Architecture     | Sequential Neural Network (Keras)        |
| Hidden Layers    | Dense(16, ReLU) → Dense(8, ReLU)         |
| Output Layer     | Dense(1, Sigmoid)                        |
| Optimizer        | Adam                                     |
| Loss Function    | Binary Crossentropy                      |
| Test Accuracy    | **97.18%**                               |
| Input Features   | 8 (gender, age, hypertension, heart_disease, smoking_history, bmi, HbA1c_level, blood_glucose_level) |

---

## 🚀 Quick Start

### Prerequisites
- **Python 3.10+** (with pip)
- **Node.js 18+** (with npm)

### 1. Start the Backend

```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

The API will be available at `http://localhost:8000`.
- Health check: `GET http://localhost:8000/health`
- Predict: `POST http://localhost:8000/predict`

### 2. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 📁 Project Structure

```
diabetes-ai-app/
│
├── backend/
│   ├── main.py                    # FastAPI application
│   ├── requirements.txt           # Python dependencies
│   └── model/
│       ├── diabetes_model.h5      # Trained Keras model
│       └── scaler.pkl             # Saved StandardScaler
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx                # Main application component
│   │   ├── api.js                 # Axios API client
│   │   ├── index.css              # Global styles & animations
│   │   ├── main.jsx               # React entry point
│   │   └── components/
│   │       ├── Header.jsx         # App header with status
│   │       ├── PredictionForm.jsx # Patient data input form
│   │       ├── ResultCard.jsx     # Prediction result display
│   │       └── LoadingSpinner.jsx # Loading animation
│   ├── index.html
│   └── package.json
│
├── outputs/
│   ├── epoch_training.png
│   ├── confusion_matrix.png
│   ├── accuracy_graph.png
│   └── final_accuracy.png
│
├── notebook/
│   └── Diabetes_Neural_Network.ipynb
│
├── dataset/
│   └── diabetes_prediction_dataset.csv
│
├── report/
│   └── Mini_Project_Report.pdf
│
├── generate_scaler.py             # One-time scaler generation
└── README.md
```

---

## 🔌 API Reference

### `GET /health`
Health check endpoint.

**Response:**
```json
{ "status": "healthy", "model_loaded": true }
```

### `POST /predict`
Predict diabetes risk for a patient.

**Request Body:**
```json
{
  "gender": 0,
  "age": 50,
  "hypertension": 1,
  "heart_disease": 0,
  "smoking_history": 4,
  "bmi": 28.5,
  "HbA1c_level": 6.5,
  "blood_glucose_level": 140
}
```

**Encoding Reference:**

| Field           | Values                                                      |
|-----------------|-------------------------------------------------------------|
| gender          | 0=Female, 1=Male, 2=Other                                  |
| hypertension    | 0=No, 1=Yes                                                |
| heart_disease   | 0=No, 1=Yes                                                |
| smoking_history | 0=No Info, 1=current, 2=ever, 3=former, 4=never, 5=not current |

**Response:**
```json
{
  "prediction": "Diabetic",
  "probability": 0.7823
}
```

---

## 🛠️ Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React, Vite, Tailwind CSS, Axios  |
| Backend   | FastAPI, Uvicorn, Pydantic        |
| ML/AI     | TensorFlow/Keras, scikit-learn    |
| Data      | NumPy, Pandas                     |

---

## 📄 License

This project is developed for academic/educational purposes as a Mini Project.
