from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_bcrypt import Bcrypt
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity

import keras
from keras.models import load_model
from keras.preprocessing.image import load_img, img_to_array

from yield_production import RiceYieldProduction

import numpy as np
import os
import sqlite3
import requests
from datetime import datetime
import joblib
import pandas as pd


# ✅ Crop Rotation imports
from crop_rotation import adjust_npk, recommend_crop, get_rainfall_by_district, district_list


# ------------------------------
# Initialize Flask App
# ------------------------------
app = Flask(__name__)
CORS(app)
bcrypt = Bcrypt(app)

app.config['JWT_SECRET_KEY'] = 'your-secure-secret-key-change-this-in-production-minimum-32-chars-required'
jwt = JWTManager(app)


# ------------------------------
# Load ML Models
# ------------------------------
soil_model = load_model("soil_cnn_model_finetuned.h5")
img_height, img_width = 128, 128

class_labels = {
    0: 'Alluvial soil',
    1: 'Black Soil',
    2: 'Clay soil',
    3: 'Red soil'
}

nutrient_model = joblib.load("nutrient_model.pkl")
fertilizer_model = joblib.load("fertilizer_model.pkl")
label_encoder = joblib.load("fertilizer_label_encoder.pkl")
district_encoder = joblib.load("district_encoder.pkl")
soil_encoder = joblib.load("soil_encoder.pkl")
crop_encoder = joblib.load("crop_encoder.pkl")
fert_encoder = joblib.load("fertilizer_encoder.pkl")

yield_system = RiceYieldProduction()
yield_system.load_model()
# ------------------------------
# API KEY
# ------------------------------
OPENWEATHER_API_KEY = "f1128f420ff1b3b58cf419bc2fff2ebd"
THINGSPEAK_CHANNEL_ID = "3118602"
THINGSPEAK_READ_API_KEY = "EZRV8V1ZWPM4QWRI"


# ------------------------------
# District Coordinates
# ------------------------------
DISTRICT_COORDS = {
    "Sangli": {"lat": 16.8524, "lon": 74.5815},
    "Kolhapur": {"lat": 16.7050, "lon": 74.2433},
    "Solapur": {"lat": 17.6599, "lon": 75.9064},
    "Satara": {"lat": 17.6805, "lon": 73.9931},
    "Pune": {"lat": 18.5204, "lon": 73.8567}
}


# ------------------------------
# Weather Functions
# ------------------------------
def get_live_temperature(lat, lon):
    url = "https://api.openweathermap.org/data/2.5/weather"

    params = {
        "lat": lat,
        "lon": lon,
        "appid": OPENWEATHER_API_KEY,
        "units": "metric"
    }

    try:
        response = requests.get(url, params=params)
        data = response.json()

        if response.status_code != 200:
            return 30

        return data["main"]["temp"]

    except:
        return 30


def get_annual_rainfall(lat, lon):
    year = datetime.now().year - 1

    url = f"https://archive-api.open-meteo.com/v1/archive?latitude={lat}&longitude={lon}&start_date={year}-01-01&end_date={year}-12-31&daily=precipitation_sum&timezone=auto"

    try:
        response = requests.get(url)
        data = response.json()

        rainfall_list = data.get("daily", {}).get("precipitation_sum", [])
        return sum(rainfall_list) if rainfall_list else 1000

    except:
        return 1000


# ------------------------------
# Nutrient Level
# ------------------------------
def nutrient_level(value, low, high):
    if value < low:
        return "Low"
    elif value > high:
        return "High"
    else:
        return "Medium"


# ------------------------------
# Initialize Database
# ------------------------------
def init_db():
    conn = sqlite3.connect("users.db")
    c = conn.cursor()

    c.execute("""
        CREATE TABLE IF NOT EXISTS users(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT
        )
    """)

    conn.commit()
    conn.close()


init_db()
from flask import jsonify, request

@app.route("/api/weather")
def get_weather():
    lat = request.args.get("lat")
    lon = request.args.get("lon")

    if not lat or not lon:
        return jsonify({"error": "Missing coordinates"}), 400

    try:
        # ---------------- CURRENT WEATHER ----------------
        current_url = "https://api.openweathermap.org/data/2.5/weather"
        current_params = {
            "lat": lat,
            "lon": lon,
            "appid": OPENWEATHER_API_KEY,
            "units": "metric"
        }

        current_res = requests.get(current_url, params=current_params).json()

        current = {
            "temp": current_res["main"]["temp"],
            "feels_like": current_res["main"]["feels_like"],
            "humidity": current_res["main"]["humidity"],
            "pressure": current_res["main"]["pressure"],
            "visibility": current_res.get("visibility", 10000),
            "wind_speed": current_res["wind"]["speed"],
            "condition": current_res["weather"][0]["main"],
            "description": current_res["weather"][0]["description"]
        }

        location = current_res["name"]

        # ---------------- HOURLY + DAILY (SIMPLIFIED MOCK) ----------------
        # (You can improve later with OneCall API)

        hourly = []
        for i in range(6):
            hourly.append({
                "time": f"{i+1}h",
                "temp": current["temp"] + i,
                "humidity": current["humidity"],
                "condition": current["condition"],
                "description": current["description"]
            })

        daily = []
        for i in range(5):
            daily.append({
                "date": f"Day {i+1}",
                "temp_max": current["temp"] + 2,
                "temp_min": current["temp"] - 2,
                "humidity": current["humidity"],
                "wind_speed": current["wind_speed"],
                "condition": current["condition"],
                "description": current["description"]
            })

        return jsonify({
            "current": current,
            "hourly": hourly,
            "daily": daily,
            "location": location
        })

    except Exception as e:
        return jsonify({"error": "Weather fetch failed"}), 500
    
# ------------------------------
# ThingSpeak IoT Fetch
# ------------------------------
THINGSPEAK_CHANNEL_ID = "3118602"
THINGSPEAK_READ_API_KEY = "EZRV8V1ZWPM4QWRI"

def get_iot_data():
    url = f"https://api.thingspeak.com/channels/{THINGSPEAK_CHANNEL_ID}/feeds.json?api_key={THINGSPEAK_READ_API_KEY}&results=1"

    try:
        response = requests.get(url)
        data = response.json()

        # ✅ SAFE CHECK (IMPORTANT)
        if "feeds" not in data or len(data["feeds"]) == 0:
            print("⚠️ No IoT data found")
            return {
                "temperature": 0,
                "humidity": 0,
                "moisture": 0
            }

        feed = data["feeds"][0]

        return {
            "temperature": float(feed.get("field1") or 0),
            "humidity": float(feed.get("field2") or 0),
            "moisture": float(feed.get("field3") or 0)
        }

    except Exception as e:
        print("❌ IoT Fetch Error:", e)
        return {
            "temperature": 0,
            "humidity": 0,
            "moisture": 0
        }
# ------------------------------
# Signup
# ------------------------------
@app.route("/signup", methods=["POST"])
def signup():
    data = request.get_json()

    username = data.get("username")
    password = data.get("password")

    if not username or not password:
        return jsonify({"error": "username and password required"}), 400

    hashed_pw = bcrypt.generate_password_hash(password).decode("utf-8")

    try:
        conn = sqlite3.connect("users.db")
        c = conn.cursor()

        c.execute(
            "INSERT INTO users(username,password) VALUES(?,?)",
            (username, hashed_pw)
        )

        conn.commit()
        conn.close()

        return jsonify({"message": "User created"}), 201

    except sqlite3.IntegrityError:
        return jsonify({"message": "Username already exists"}), 409


# ------------------------------
# Login
# ------------------------------
@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()

    username = data.get("username")
    password = data.get("password")

    conn = sqlite3.connect("users.db")
    c = conn.cursor()

    c.execute("SELECT password FROM users WHERE username=?", (username,))
    row = c.fetchone()

    conn.close()

    if row and bcrypt.check_password_hash(row[0], password):
        token = create_access_token(identity=username)
        return jsonify({"token": token})

    return jsonify({"message": "Invalid credentials"}), 401


# ------------------------------
# 🌾 CROP ROTATION ROUTE
# ------------------------------
@app.route("/crop-rotation", methods=["POST"])
@jwt_required()
def crop_rotation():
    data = request.get_json()

    previous_crop = data.get("previous_crop")
    district = data.get("district")

    if not previous_crop or not district:
        return jsonify({"error": "previous_crop and district required"}), 400

    n, p, k = adjust_npk(previous_crop)
    rainfall = get_rainfall_by_district(district)

    if rainfall is None:
        return jsonify({"error": "District not found"}), 400

    recommended_crop = recommend_crop(n, p, k, rainfall, district)

    return jsonify({
        "previous_crop": previous_crop,
        "district": district,
        "adjusted_n": n,
        "adjusted_p": p,
        "adjusted_k": k,
        "rainfall": rainfall,
        "recommended_crop": recommended_crop
    })


# ------------------------------
# Districts Route
# ------------------------------
@app.route("/districts", methods=["GET"])
@jwt_required()
def get_districts():
    return jsonify({"districts": district_list})

# ------------------------------
# IoT Route (DEBUG VERSION ✅)
# ------------------------------
@app.route("/iot-data", methods=["GET"])
def iot_data():   # ❌ TEMP remove jwt_required
    data = get_iot_data()

    print("📡 IoT Data:", data)   # ✅ DEBUG LINE

    return jsonify(data)

# ------------------------------
# EXISTING PREDICT ROUTE (UNCHANGED)
# ------------------------------
@app.route("/predict", methods=["POST"])
@jwt_required()
def predict():
    current_user = get_jwt_identity()

    if "image" not in request.files:
        return jsonify({"error": "Image required"}), 400

    district = request.form.get("district")

    if district not in DISTRICT_COORDS:
        return jsonify({"error": "District not supported"}), 400

    crop = "Paddy"

    file = request.files["image"]
    os.makedirs("temp", exist_ok=True)
    file_path = os.path.join("temp", file.filename)
    file.save(file_path)

    try:
        img = load_img(file_path, target_size=(img_height, img_width))
        img_array = img_to_array(img) / 255.0
        img_array = np.expand_dims(img_array, axis=0)

        preds = soil_model.predict(img_array)
        class_index = np.argmax(preds)
        soil_type = class_labels[class_index]

        lat = DISTRICT_COORDS[district]["lat"]
        lon = DISTRICT_COORDS[district]["lon"]

        temperature = get_live_temperature(lat, lon)
        rainfall = get_annual_rainfall(lat, lon)

        iot = get_iot_data()

        temperature = iot.get("temperature") or temperature
        humidity = iot.get("humidity")
        moisture = iot.get("moisture")

        district_enc = district_encoder.transform([district])[0]
        soil_enc = soil_encoder.transform(["Black"])[0]
        crop_enc = crop_encoder.transform([crop])[0]

        nutrient_input = np.array([[district_enc, soil_enc, rainfall, temperature]])
        nutrient_prediction = nutrient_model.predict(nutrient_input)[0]

        nitrogen, phosphorus, potassium, ph = nutrient_prediction

        # ------------------------------
        # 💧 Irrigation Logic
        # ------------------------------
        if moisture is not None:
           if moisture < 30:
                irrigation = "High (Soil Dry)"
           elif moisture < 60:
                irrigation = "Moderate"
           else:
                irrigation = "Low (Soil Wet)"
        else:
            irrigation = "Unknown"

        # ------------------------------
        # ⚠️ Risk Logic
        # ------------------------------
        if temperature > 35:
            risk = "High Temperature Stress"
        elif humidity and humidity > 80:
            risk = "High Humidity Risk"
        else:
            risk = "Normal"

        fert_input = np.array([[district_enc, soil_enc, nitrogen, phosphorus, potassium, ph, rainfall, temperature, crop_enc]])

        probs = fertilizer_model.predict_proba(fert_input)
        top3 = np.argsort(probs[0])[-3:][::-1]
        fertilizers = fert_encoder.inverse_transform(top3.astype(int))

    except Exception as e:
        return jsonify({"error": "Prediction failed"}), 500

    finally:
        if os.path.exists(file_path):
            os.remove(file_path)

    return jsonify({
    "soil_type": soil_type,
    "recommended_fertilizers": list(fertilizers),

    # 🔌 IoT Data
    "iot_data": iot,

    # 🌦 Weather + IoT Combined
    "temperature": temperature,
    "humidity": humidity,
    "moisture": moisture,

    # 🧠 Smart Insights
    "irrigation": irrigation,
    "risk": risk
})

#yield_prediction

@app.route("/predict_yield", methods=["POST"])
def predict_yield():
    try:
        data = request.get_json()

        if not data or "District_Name" not in data or "Area" not in data:
            return jsonify({"error": "Missing required fields"}), 400

        input_dict = {
            "District_Name": data["District_Name"].title(),
            "Soil_color": "Black",
            "Crop": "Sugarcane",
            "Fertilizer": "Urea",
            "Area": float(data["Area"]),
            "Rainfall": 1000,
            "Temperature": 25
        }

        result = yield_system.predict_yield(input_dict)

        return jsonify({
            "predicted_yield": round(float(result), 2)
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500
# ------------------------------
# Run Server
# ------------------------------
if __name__ == "__main__":
    app.run(debug=True, port=5000)