from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_bcrypt import Bcrypt
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.image import load_img, img_to_array
import numpy as np
import os
import sqlite3
import requests
import pandas as pd
from datetime import datetime

# ------------------------------
# Initialize Flask App
# ------------------------------
app = Flask(__name__)
CORS(app)
bcrypt = Bcrypt(app)

app.config['JWT_SECRET_KEY'] = 'super-secret-key'
jwt = JWTManager(app)

# ------------------------------
# Load CNN Model
# ------------------------------
model = load_model("soil_cnn_model_finetuned.h5")
img_height, img_width = 128, 128

class_labels = {
    0: 'Alluvial soil',
    1: 'Black Soil',
    2: 'Clay soil',
    3: 'Red soil'
}

# ------------------------------
# Load Dataset (NPK + pH)
# ------------------------------
dataset = pd.read_csv("augmented_rice_dataset.csv")

def get_npk_ph_from_dataset(district, soil_type):
    filtered = dataset[
        (dataset["districtname"] == district) &
        (dataset["soilcolor"] == soil_type)
    ]

    if filtered.empty:
        return None

    row = filtered.iloc[0]

    return {
        "N": float(row["nitrogen"]),
        "P": float(row["phosphorus"]),
        "K": float(row["potassium"]),
        "pH": float(row["ph"])
    }

# ------------------------------
# Initialize SQLite Database
# ------------------------------
def init_db():
    conn = sqlite3.connect('users.db')
    c = conn.cursor()
    c.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        )
    ''')
    conn.commit()
    conn.close()

init_db()

# ------------------------------
# Signup Route
# ------------------------------
@app.route('/signup', methods=['POST'])
def signup():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    if not username or not password:
        return jsonify(message="Username and password required"), 400

    hashed_pw = bcrypt.generate_password_hash(password).decode('utf-8')

    try:
        conn = sqlite3.connect('users.db')
        c = conn.cursor()
        c.execute('INSERT INTO users (username, password) VALUES (?, ?)', (username, hashed_pw))
        conn.commit()
        conn.close()
        return jsonify(message="User created successfully"), 201
    except sqlite3.IntegrityError:
        return jsonify(message="Username already exists"), 409

# ------------------------------
# Login Route
# ------------------------------
@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    conn = sqlite3.connect('users.db')
    c = conn.cursor()
    c.execute('SELECT password FROM users WHERE username = ?', (username,))
    row = c.fetchone()
    conn.close()

    if row and bcrypt.check_password_hash(row[0], password):
        token = create_access_token(identity=username)
        return jsonify(token=token), 200

    return jsonify(message="Invalid credentials"), 401


# ------------------------------
# Protected Soil Prediction Route
# ------------------------------
@app.route("/predict", methods=["POST"])
@jwt_required()
def predict():
    current_user = get_jwt_identity()

    if "image" not in request.files or "district" not in request.form:
        return jsonify({"error": "Image and district required"}), 400

    file = request.files["image"]
    district = request.form["district"]

    # Save temp image
    os.makedirs("temp", exist_ok=True)
    file_path = os.path.join("temp", file.filename)
    file.save(file_path)

    # Process image
    img = load_img(file_path, target_size=(img_height, img_width))
    img_array = img_to_array(img) / 255.0
    img_array = np.expand_dims(img_array, axis=0)

    preds = model.predict(img_array)
    class_index = np.argmax(preds, axis=1)[0]
    predicted_soil = class_labels[class_index]

    os.remove(file_path)

    # ------------------------------
    # Get NPK + pH from Dataset
    # ------------------------------
    nutrient_data = get_npk_ph_from_dataset(district, predicted_soil)

    if nutrient_data is None:
        return jsonify({
            "error": "No dataset match found for this district and soil type"
        }), 404

    # ------------------------------
    # Simulated IoT Readings
    # Replace with real sensor API later
    # ------------------------------
    iot_temperature = 30
    iot_moisture = 65

    return jsonify({
        "user": current_user,
        "district": district,
        "soil_type": predicted_soil,
        "temperature": iot_temperature,
        "moisture": iot_moisture,
        "N": nutrient_data["N"],
        "P": nutrient_data["P"],
        "K": nutrient_data["K"],
        "pH": nutrient_data["pH"]
    })


# ------------------------------
# Weather API Route (UNCHANGED)
# ------------------------------
OPENWEATHER_API_KEY = "YOUR_API_KEY"

@app.route('/api/weather', methods=['GET'])
def get_weather():
    try:
        lat = request.args.get('lat')
        lon = request.args.get('lon')

        if not lat or not lon:
            return jsonify({'error': 'Latitude and longitude required'}), 400

        current_url = 'https://api.openweathermap.org/data/2.5/weather'
        current_params = {'lat': lat, 'lon': lon, 'appid': OPENWEATHER_API_KEY, 'units': 'metric'}
        current_response = requests.get(current_url, params=current_params)
        current_data = current_response.json()

        if current_response.status_code != 200:
            return jsonify({'error': 'Weather fetch failed'}), 500

        return jsonify(current_data)

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "Soil Analysis Backend Running Successfully"}), 200

# ------------------------------
# Health Check
# ------------------------------
@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy'}), 200


# ------------------------------
# Run Server
# ------------------------------
if __name__ == "__main__":
    app.run(debug=True, port=5000)
