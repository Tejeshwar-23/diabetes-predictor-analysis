"""
One-time script to generate scaler.pkl from the dataset.
Uses the EXACT same preprocessing pipeline as the training notebook:
  1. Load dataset
  2. LabelEncode 'gender' and 'smoking_history'
  3. Drop 'diabetes' target column
  4. Fit StandardScaler on the features
  5. Save scaler to pickle file

Run this ONCE, then copy scaler.pkl into backend/model/
"""

import pandas as pd
import pickle
from sklearn.preprocessing import StandardScaler, LabelEncoder

# Load the dataset (same as notebook)
data = pd.read_csv("diabetes_prediction_dataset.csv/diabetes_prediction_dataset.csv")

# Encode categorical features (same as notebook)
le_gender = LabelEncoder()
le_smoking = LabelEncoder()

data['gender'] = le_gender.fit_transform(data['gender'])
data['smoking_history'] = le_smoking.fit_transform(data['smoking_history'])

# Print the label mappings for reference
print("Gender mapping:")
for i, cls in enumerate(le_gender.classes_):
    print(f"  {cls} -> {i}")

print("\nSmoking history mapping:")
for i, cls in enumerate(le_smoking.classes_):
    print(f"  {cls} -> {i}")

# Separate features (same as notebook)
X = data.drop("diabetes", axis=1)

# Fit scaler (same as notebook)
scaler = StandardScaler()
scaler.fit(X)

# Save scaler
pickle.dump(scaler, open("scaler.pkl", "wb"))
print("\n✅ scaler.pkl saved successfully!")
print(f"   Feature means: {scaler.mean_}")
print(f"   Feature stds:  {scaler.scale_}")
