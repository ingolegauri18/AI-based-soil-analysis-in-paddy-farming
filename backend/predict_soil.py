import numpy as np
import os
import tkinter as tk
from tkinter import filedialog
from keras.models import load_model
from keras.preprocessing.image import image

# ==========================
# 1️⃣ LOAD TRAINED MODEL
# ==========================
MODEL_PATH = r"C:\Users\boltk\Downloads\AI-based-soil-analysis-in-paddy-farming-main\backend\soil_cnn_model.h5"

if not os.path.exists(MODEL_PATH):
    print("Model file not found at:", MODEL_PATH)
    exit()

model = load_model(MODEL_PATH)
print("Model loaded successfully!")

# ==========================
# 2️⃣ DEFINE CLASS NAMES
# IMPORTANT: Must match training folder order
# ==========================
class_names = ['Alluvial soil', 'Black soil', 'Clay soil', 'Red soil']

# ==========================
# 3️⃣ FUNCTION TO PREDICT SOIL TYPE
# ==========================
def predict_soil_type(img_path):

    img_height, img_width = 128, 128

    # Load image
    img = image.load_img(img_path, target_size=(img_height, img_width))
    img_array = image.img_to_array(img)

    # Normalize image
    img_array = img_array / 255.0

    # Add batch dimension
    img_array = np.expand_dims(img_array, axis=0)

    # Predict
    prediction = model.predict(img_array)
    predicted_class_index = np.argmax(prediction)

    predicted_soil = class_names[predicted_class_index]
    confidence = float(np.max(prediction))

    return predicted_soil, confidence


# ==========================
# 4️⃣ MAIN EXECUTION
# ==========================
if __name__ == "__main__":

    # Hide main tkinter window
    root = tk.Tk()
    root.withdraw()

    print("Please select a soil image from your device...")

    # Open file dialog
    file_path = filedialog.askopenfilename(
        title="Select Soil Image",
        filetypes=[("Image Files", "*.jpg *.jpeg *.png")]
    )

    if not file_path:
        print("No file selected!")
        exit()

    soil_type, confidence = predict_soil_type(file_path)

    print("\nSelected Image:", file_path)
    print("Predicted Soil Type:", soil_type)
    print("Confidence:", round(confidence * 100, 2), "%")
