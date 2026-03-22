# Flask API - Main App
from flask import Flask, request, jsonify
import os
from utils.predict import predict_image
from utils.nutrition import get_nutrition
from flask_cors import CORS

app = Flask(__name__)

CORS(app, resources={r"/*": {"origins": "*"}})

# Upload folder
UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


# Health Check Endpoint
@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Food Nutrition API is running 🚀"
    })


# Prediction Endpoint
@app.route("/predict", methods=["POST"])
def predict():

    # Check file
    if 'image' not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files['image']

    if file.filename == '':
        return jsonify({"error": "Empty filename"}), 400

    # Save file
    filepath = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(filepath)

    try:
        # Prediction
        food_name, confidence = predict_image(filepath)

        # Nutrition
        nutrition = get_nutrition(food_name)

        # Response
        return jsonify({
            "food": food_name,
            "confidence": round(confidence, 2),
            "nutrition": nutrition
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# Run Server
if __name__ == "__main__":
    app.run(debug=True)
