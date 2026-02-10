from flask import Flask, render_template, request
import pandas as pd
import numpy as np
import pickle
import os

app = Flask(__name__)

# Load Model
MODEL_PATH = 'models/model.pkl'
model_data = None

if os.path.exists(MODEL_PATH):
    with open(MODEL_PATH, 'rb') as f:
        model_data = pickle.load(f)
else:
    print("Model not found! Please run train_model.py first.")

@app.route('/', methods=['GET', 'POST'])
@app.route('/predict', methods=['POST'])
def index():
    prediction = None
    
    # Get feature names from the model data
    # Filter out input features (exclude label if it was saved, but our save logic saved X.columns)
    columns = model_data['columns'] if model_data else []
    
    if request.method == 'POST':
        try:
            # We need to construct the full 41-feature vector that the model expects.
            # Since the UI only asks for ~6 key features, we will fill the rest with sensible defaults (0 or mode).
            
            # Map of UI fields to dataset columns
            input_map = {
                'duration': float(request.form.get('duration', 0)),
                'protocol_type': request.form.get('protocol_type', 'tcp'),
                'service': request.form.get('service', 'http'),
                'src_bytes': float(request.form.get('src_bytes', 0)),
                'dst_bytes': float(request.form.get('dst_bytes', 0)),
                'num_failed_logins': float(request.form.get('num_failed_logins', 0)),
                'flag': 'SF' # Default to normal flag
            }

            full_features = []
            
            for col in columns:
                val = 0 # Default value for missing features
                
                if col in input_map:
                    val = input_map[col]
                
                # Check if this column needs encoding
                if col in model_data['encoders']:
                    encoder = model_data['encoders'][col]
                    # Handle unseen labels carefully
                    if val in encoder.classes_:
                        val = encoder.transform([val])[0]
                    else:
                        val = 0 # Fallback
                else:
                    # If it's not in our input map and not categorical, keep it as 0
                    # (In a real scenario, you might use the mean of the training data)
                    pass
                    
                full_features.append(val)
            
            # Make prediction
            features = np.array(full_features).reshape(1, -1)
            model = model_data['model']
            pred = model.predict(features)[0]
            prediction = pred
            
        except Exception as e:
            print(f"Error during prediction: {e}")
            prediction = "Error: " + str(e)

    return render_template('index.html', features=columns, prediction=prediction)

if __name__ == "__main__":
    app.run(debug=True, port=5000)
