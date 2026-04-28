import tensorflow as tf
from tensorflow.keras.models import load_model

# -------------------------
# 1️⃣ Load your trained model
# -------------------------
model_path = "soil_cnn_model_finetuned.h5"

# -------------------------
# 2️⃣ Print model summary
# -------------------------
print("\n📌 Loaded Model Summary:\n")
model.summary()
