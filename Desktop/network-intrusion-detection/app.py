from flask import Flask, render_template, request, jsonify
import pandas as pd
import numpy as np
import pickle
import os
from datetime import datetime

app = Flask(__name__)

# Load Model
MODEL_PATH = 'models/model.pkl'
model_data = None

if os.path.exists(MODEL_PATH):
    with open(MODEL_PATH, 'rb') as f:
        model_data = pickle.load(f)
else:
    print("Model not found! Please run train_model.py first.")

# Attack Information Dictionary with formatted info
ATTACK_INFO = {
    'dos': {
        'name': 'Denial of Service (DoS)',
        'description': 'Flooding the system with excessive traffic to make it unavailable.',
        'severity': 'High',
        'prevention': 'Use firewall, rate limiting, and traffic filtering.'
    },
    'probe': {
        'name': 'Probing (Probe)',
        'description': 'Surveillance and scanning intended to gather info or find vulnerabilities.',
        'severity': 'Medium',
        'prevention': 'Disable unnecessary services, use IDS/IPS to detect scanning.'
    },
    'r2l': {
        'name': 'Remote to Local (R2L)',
        'description': 'Unauthorized access from a remote machine to a local machine.',
        'severity': 'High',
        'prevention': 'Enforce strong passwords, use multi-factor authentication.'
    },
    'u2r': {
        'name': 'User to Root (U2R)',
        'description': 'Unauthorized access to local superuser (root) privileges.',
        'severity': 'High',
        'prevention': 'Apply least privilege principles, monitor privilege escalation.'
    }
}

# Dashboard Statistics
dashboard_data = {
    'total_attacks': 0,
    'attack_counts': {'dos': 0, 'probe': 0, 'r2l': 0, 'u2r': 0},
    'recent_logs': []
}

@app.route('/', methods=['GET'])
def index():
    return render_template('index.html')

@app.route('/dashboard', methods=['GET'])
def dashboard():
    return render_template('dashboard.html')

# REST API routing for backend connection
@app.route('/api/predict', methods=['POST'])
def predict_api():
    columns = model_data['columns'] if model_data else []
    try:
        # Load from json data payload 
        data = request.json
        input_map = {
            'duration': float(data.get('duration', 0)),
            'protocol_type': data.get('protocol_type', 'tcp'),
            'service': data.get('service', 'http'),
            'src_bytes': float(data.get('src_bytes', 0)),
            'dst_bytes': float(data.get('dst_bytes', 0)),
            'num_failed_logins': float(data.get('num_failed_logins', 0)),
            'flag': 'SF'
        }

        full_features = []
        for col in columns:
            val = 0
            if col in input_map:
                val = input_map[col]
            if col in model_data['encoders']:
                encoder = model_data['encoders'][col]
                if val in encoder.classes_:
                    val = encoder.transform([val])[0]
                else:
                    val = 0
            full_features.append(val)
        
        # Perform prediction mapping
        features = np.array(full_features).reshape(1, -1)
        model = model_data['model']
        pred = model.predict(features)[0]
        
        attack_details = None
        if pred != 'normal':
            dashboard_data['total_attacks'] += 1
            if pred in dashboard_data['attack_counts']:
                dashboard_data['attack_counts'][pred] += 1
            
            attack_details = ATTACK_INFO.get(pred, {})
            
            log_entry = {
                'timestamp': datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                'attack_type': attack_details.get('name', pred.upper()),
                'severity': attack_details.get('severity', 'Unknown')
            }
            dashboard_data['recent_logs'].insert(0, log_entry)
            dashboard_data['recent_logs'] = dashboard_data['recent_logs'][:10]
            
        return jsonify({
            'prediction': pred,
            'attack_details': attack_details,
            'status': 'success'
        })

    except Exception as e:
        print(f"Prediction error: {e}")
        return jsonify({'status': 'error', 'message': str(e)}), 400

@app.route('/api/stats', methods=['GET'])
def get_stats():
    return jsonify(dashboard_data)

if __name__ == "__main__":
    app.run(debug=True, port=8080)
