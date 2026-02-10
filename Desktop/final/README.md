# Network Vulnerability (Intrusion) Detection System

A Machine Learning based web application to detect network attacks and classify them into categories (DoS, Probe, R2L, U2R, Normal).

## 🚀 Project Overview
This project uses a Random Forest Classifier to analyze network traffic features and predict if the traffic is legitimate or an attack.

### 🛠️ Tech Stack
- **Frontend**: HTML5, Bootstrap 5, Custom CSS (Glassmorphism), JavaScript
- **Backend**: Python, Flask
- **Machine Learning**: Scikit-Learn (Random Forest), Pandas, NumPy

## 📂 Project Structure
```
d:/Desktop/final/
├── app.py                  # Main Flask Application
├── generate_data.py        # Generates synthetic data for demonstration
├── train_model.py          # ML Pipeline: Loads data -> Preprocesses -> Trains -> Saves Model
├── requirements.txt        # Python dependencies
├── models/
│   └── model.pkl           # Trained Model & Encoders (Serialized)
├── static/
│   └── css/
│       └── style.css       # Premium styling
└── templates/
    └── index.html          # Web Interface
```

## ⚡ How to Run
1. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **(Optional) Re-train Model**:
   If you want to generate new data and retrain:
   ```bash
   python generate_data.py
   python train_model.py
   ```

3. **Start the Application**:
   ```bash
   python app.py
   ```

4. **Access the App**:
   Open your browser and go to `http://127.0.0.1:5000`

## 📊 Project Flow
1. **Input**: User enters network parameters (Duration, Src Bytes, Protocol, etc.) on the web page.
2. **Processing**: 
   - Flask receives data.
   - Categorical features (Protocol, Service, Flag) are encoded using saved LabelEncoders.
   - Numerical features are converted to float.
3. **Prediction**: The trained Random Forest model predicts the class.
4. **Output**: Result (Normal/Attack Type) is displayed to the user.

## 🎓 Viva / Explanation for Mentor

**Q: Which algorithm did you use and why?**
A: We used **Random Forest Classifier**. It is an ensemble learning method that handles high-dimensional data well, prevents overfitting better than a single Decision Tree, and provides high accuracy for classification tasks.

**Q: How do you handle categorical data?**
A: We use **Label Encoding** to convert text labels (like 'tcp', 'http') into numbers that the model can understand. These encoders are saved so we can transform user input exactly the same way during prediction.

**Q: What is the accuracy?**
A: The current model achieves approximately **94% accuracy** on the test set.

**Q: How is the model deployed?**
A: We use **Flask**, a lightweight Python web framework, to create a web server. It loads the pickle file (serialized model) at startup and exposes an endpoint to accept user input and return predictions.
