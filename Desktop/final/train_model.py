import pandas as pd
import numpy as np
import pickle
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report

def train_model():
    print("Loading dataset...")
    df = pd.read_csv('network_data.csv')
    
    # 1. Preprocessing
    # Separate features and target
    X = df.drop('label', axis=1)
    y = df['label']
    
    # Identify categorical columns
    categorical_cols = ['protocol_type', 'service', 'flag']
    
    # We need to save encoders to handle user input later
    encoders = {}
    
    print("Encoding categorical features...")
    for col in categorical_cols:
        le = LabelEncoder()
        X[col] = le.fit_transform(X[col])
        encoders[col] = le
        
    # Scale numerical features (Optional but recommended)
    # For simplicity in this demo, we might skip complex scaling or just use standard scaler
    # scaler = StandardScaler()
    # X_scaled = scaler.fit_transform(X)
    
    # 2. Split Data
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)
    
    # 3. Model Training
    print("Training Random Forest Classifier...")
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    # 4. Evaluation
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    print(f"Model Accuracy: {accuracy * 100:.2f}%")
    print("Classification Report:")
    print(classification_report(y_test, y_pred))
    
    # 5. Save Model and Encoders
    print("Saving model and encoders...")
    data_to_save = {
        'model': model,
        'encoders': encoders,
        'columns': X.columns.tolist()  # Save column order to ensure input matches
    }
    
    with open('models/model.pkl', 'wb') as f:
        pickle.dump(data_to_save, f)
        
    print("Training complete. Model saved to 'models/model.pkl'")

if __name__ == "__main__":
    train_model()
