import joblib

soil_encoder = joblib.load("soil_encoder.pkl")
district_encoder = joblib.load("district_encoder.pkl")
crop_encoder = joblib.load("crop_encoder.pkl")
fert_encoder = joblib.load("fertilizer_encoder.pkl")

print("Soil Encoder Classes:", soil_encoder.classes_)
print("District Encoder Classes:", district_encoder.classes_)
print("Crop Encoder Classes:", crop_encoder.classes_)
print("Fertilizer Encoder Classes:", fert_encoder.classes_)