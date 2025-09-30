# app/model_handler.py

import tensorflow as tf
from PIL import Image
import numpy as np
import io
from . import config

# --- Configuration ---
# You can adjust this threshold. 50% is a good starting point.
# If the model's highest confidence is below this, we'll classify it as "Unknown".
CONFIDENCE_THRESHOLD = 0.50

# --- Load the Model ---
# This happens once when the application starts.
try:
    model = tf.keras.models.load_model(config.MODEL_PATH)
    print("✅ TensorFlow model loaded successfully.")
except Exception as e:
    print(f"❌ Error loading TensorFlow model: {e}")
    model = None

def preprocess_image(image: Image.Image, target_size=(224, 224)):
    """Preprocesses the image to fit your model's input requirements."""
    if image.mode != "RGB":
        image = image.convert("RGB")
    image = image.resize(target_size)
    image = np.asarray(image)
    image = image / 255.0  # Normalize pixel values
    image = np.expand_dims(image, axis=0)  # Add batch dimension
    return image

def predict_from_image(image_bytes: bytes):
    """Runs a prediction on the uploaded image with confidence thresholding."""
    if model is None:
        raise RuntimeError("Model is not loaded. Cannot perform prediction.")

    image = Image.open(io.BytesIO(image_bytes))
    processed_image = preprocess_image(image)

    # --- Get Model Prediction ---
    prediction = model.predict(processed_image)

    # --- Process the Prediction ---
    
    # 1. Define the class names in the EXACT order your model was trained on.
    # These are the 7 categories from the HAM10000 dataset.
    class_indices = {
        0: 'akiec', 1: 'bcc', 2: 'bkl', 3: 'df', 4: 'mel', 5: 'nv', 6: 'vasc'
    }
    
    class_full_names = {
        'akiec': "Actinic Keratoses and Intraepithelial Carcinoma",
        'bcc': "Basal Cell Carcinoma",
        'bkl': "Benign Keratosis-like Lesions",
        'df': "Dermatofibroma",
        'mel': "Melanoma",
        'nv': "Melanocytic Nevi",
        'vasc': "Vascular Lesions",
        'unknown': "Unknown or Irrelevant Image"
    }

    # 2. Get the highest confidence score and the corresponding class index
    confidence = np.max(prediction)
    predicted_class_index = np.argmax(prediction)

    # 3. Apply the Confidence Threshold
    if confidence < CONFIDENCE_THRESHOLD:
        # If confidence is too low, classify as unknown
        result_class_short = 'unknown'
    else:
        # Otherwise, get the predicted class name
        result_class_short = class_indices.get(predicted_class_index, 'unknown')

    result_class_full = class_full_names[result_class_short]
    
    return {
        "class_short": result_class_short,
        "class_full": result_class_full,
        "confidence": f"{confidence:.2%}"
    }