import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix


# ------------------------------
# Load dataset
# ------------------------------
df = pd.read_csv("augmented_rice_dataset.csv")

print("Dataset Shape:", df.shape)
print("\nFertilizer Distribution:\n")
print(df["Fertilizer"].value_counts())


# ------------------------------
# Remove column not needed
# ------------------------------
if "Link" in df.columns:
    df = df.drop(columns=["Link"])


# ------------------------------
# Create Label Encoders
# ------------------------------
district_encoder = LabelEncoder()
soil_encoder = LabelEncoder()
crop_encoder = LabelEncoder()
fert_encoder = LabelEncoder()


# ------------------------------
# Encode categorical columns
# ------------------------------
df["District_Name"] = district_encoder.fit_transform(df["District_Name"])
df["Soil_color"] = soil_encoder.fit_transform(df["Soil_color"])
df["Crop"] = crop_encoder.fit_transform(df["Crop"])

y = fert_encoder.fit_transform(df["Fertilizer"])


# ------------------------------
# Features and target
# ------------------------------
X = df[[
    "District_Name",
    "Soil_color",
    "Nitrogen",
    "Phosphorus",
    "Potassium",
    "pH",
    "Rainfall",
    "Temperature",
    "Crop"
]]


# ------------------------------
# Train-test split
# ------------------------------
X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.2,
    random_state=42
)


# ------------------------------
# Model
# ------------------------------
model = RandomForestClassifier(
    n_estimators=300,
    random_state=42
)


# ------------------------------
# Train model
# ------------------------------
model.fit(X_train, y_train)


# ------------------------------
# Predict
# ------------------------------
y_pred = model.predict(X_test)


# ------------------------------
# Results
# ------------------------------
print("\nAccuracy:", accuracy_score(y_test, y_pred))

print("\nClassification Report:\n")
print(classification_report(y_test, y_pred))

print("\nConfusion Matrix:\n")
print(confusion_matrix(y_test, y_pred))


# ------------------------------
# Save model and encoders
# ------------------------------
joblib.dump(model, "fertilizer_model.pkl")

joblib.dump(fert_encoder, "fertilizer_label_encoder.pkl")

joblib.dump(district_encoder, "district_encoder.pkl")
joblib.dump(soil_encoder, "soil_encoder.pkl")
joblib.dump(crop_encoder, "crop_encoder.pkl")


print("\nModel and encoders saved successfully!")