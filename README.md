# 🍽️ FoodSnap AI: Identify Food, Analyze Nutrition

FoodSnap AI is an end-to-end Deep Learning web application that identifies food items from images and provides detailed nutritional information such as calories, protein, carbohydrates, fat, and fiber.

---

## 🚀 Features

- Upload food image  
- AI-based food classification (36 classes)  
- Confidence score prediction  
- Nutrition analysis (Calories, Protein, Carbs, Fat, Fiber)  
- Modern UI with image preview and charts  
- REST API integration  

---

## 🧠 Tech Stack

### 🔹 Machine Learning / Deep Learning
- TensorFlow / Keras
- MobileNetV2 (Transfer Learning)
- ImageDataGenerator (Data Augmentation)

### 🔹 Backend
- Flask
- Flask-CORS
- Pandas, NumPy
- Pillow

### 🔹 Frontend
- React.js
- Tailwind CSS
- Axios
- Recharts

---

## 🧪 Dataset

### 📸 Image Dataset
- 36 food categories (fruits + vegetables)
- Train / Validation / Test split
- URL (https://www.kaggle.com/datasets/kritikseth/fruit-and-vegetable-image-recognition/data)

### 🥗 Nutrition Dataset
- CSV file with:
  - Calories
  - Protein
  - Carbohydrates
  - Fat
  - Fiber

---

## ⚙️ Machine Learning Pipeline

1. Data Collection  
2. Data Preprocessing (resize, normalize, augment)  
3. Model Building (MobileNetV2)  
4. Training  
5. Evaluation  
6. Inference + Nutrition Mapping  

---

## 🤖 Model Performance

- Accuracy: ~96%

---

## 🔌 Backend (Flask API)

### ▶️ Run Backend
- pip install -r requirements.txt
- python app.py

### 🌐 API Endpoint

**POST** `/predict`

#### Request:
- form-data
  - key: `image`
  - value: image file

### ▶️ Run Frontend
- npm install
- npm start
