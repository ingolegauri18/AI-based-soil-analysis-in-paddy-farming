import pandas as pd
import joblib
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder

# ===== 1. Load Dataset =====
df = pd.read_csv("augmented_rice_dataset.csv")

# ===== 2. Encode Categorical Columns =====
le_district = LabelEncoder()
le_soil = LabelEncoder()

df["District_Name"] = le_district.fit_transform(df["District_Name"])
df["Soil_color"] = le_soil.fit_transform(df["Soil_color"])

# ===== 3. Define Features (Inputs) =====
X = df[["District_Name", "Soil_color", "Rainfall", "Temperature"]]

# ===== 4. Define Targets (Outputs) =====
y = df[["Nitrogen", "Phosphorus", "Potassium", "pH"]]

# ===== 5. Train-Test Split =====
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# ===== 6. Train Model =====
model = RandomForestRegressor(n_estimators=200, random_state=42)
model.fit(X_train, y_train)

# ===== 7. Save Model & Encoders =====
joblib.dump(model, "nutrient_model.pkl")
joblib.dump(le_district, "district_encoder.pkl")
joblib.dump(le_soil, "soil_encoder.pkl")

print("✅ Nutrient model trained and saved successfully!")
