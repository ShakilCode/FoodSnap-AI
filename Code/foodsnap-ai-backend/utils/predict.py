# Prediction Utility

import numpy as np
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image

# Load model
model = load_model("model/food_model.keras")

# Class labels (IMPORTANT - must match training order)
# You can print train_generator.class_indices and paste here
CLASS_NAMES = [
    'apple', 'banana', 'beetroot', 'bell pepper', 'cabbage', 'capsicum',
    'carrot', 'cauliflower', 'chilli pepper', 'corn', 'cucumber', 'eggplant',
    'garlic', 'ginger', 'grapes', 'jalapeno', 'kiwi', 'lemon', 'lettuce',
    'mango', 'onion', 'orange', 'paprika', 'peas', 'pear', 'pineapple',
    'pomegranate', 'potato', 'radish', 'soybean', 'spinach', 'sweet potato',
    'sweetcorn', 'tomato', 'turnip', 'watermelon'
]


def predict_image(img_path):
    """
    Predict food from image
    """
    img = image.load_img(img_path, target_size=(224, 224))
    img_array = image.img_to_array(img) / 255.0
    img_array = np.expand_dims(img_array, axis=0)

    pred = model.predict(img_array)

    class_idx = np.argmax(pred)
    confidence = float(np.max(pred))

    food_name = CLASS_NAMES[class_idx]

    return food_name, confidence
