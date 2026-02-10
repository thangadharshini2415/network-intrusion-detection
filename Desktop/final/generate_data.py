import pandas as pd
import numpy as np
import random

# Define the columns typical for an IDS dataset (subset of NSL-KDD)
columns = [
    'duration', 'protocol_type', 'service', 'flag', 'src_bytes', 'dst_bytes',
    'land', 'wrong_fragment', 'urgent', 'hot', 'num_failed_logins',
    'logged_in', 'num_compromised', 'root_shell', 'su_attempted',
    'num_root', 'num_file_creations', 'num_shells', 'num_access_files',
    'is_host_login', 'is_guest_login', 'count', 'srv_count', 'serror_rate',
    'srv_serror_rate', 'rerror_rate', 'srv_rerror_rate', 'same_srv_rate',
    'diff_srv_rate', 'srv_diff_host_rate', 'dst_host_count',
    'dst_host_srv_count', 'dst_host_same_srv_rate', 'dst_host_diff_srv_rate',
    'dst_host_same_src_port_rate', 'dst_host_srv_diff_host_rate',
    'dst_host_serror_rate', 'dst_host_srv_serror_rate',
    'dst_host_rerror_rate', 'dst_host_srv_rerror_rate', 'label'
]

# Attack types for simulation
attack_types = ['normal', 'dos', 'probe', 'r2l', 'u2r']

def generate_synthetic_data(num_samples=1000):
    data = []
    
    for _ in range(num_samples):
        # Randomly assign a label
        label = np.random.choice(attack_types, p=[0.6, 0.2, 0.1, 0.05, 0.05])
        
        # Simulate features based on label (simplified logic for demonstration)
        if label == 'normal':
            duration = np.random.randint(0, 100)
            src_bytes = np.random.randint(100, 5000)
            dst_bytes = np.random.randint(100, 10000)
            logged_in = 1
        elif label == 'dos':
            duration = 0
            src_bytes = np.random.randint(0, 100)
            dst_bytes = 0
            logged_in = 0
        elif label == 'probe':
            duration = np.random.randint(0, 10)
            src_bytes = np.random.randint(0, 200)
            dst_bytes = 0
            logged_in = 0
        else: # r2l or u2r
            duration = np.random.randint(100, 1000)
            src_bytes = np.random.randint(500, 2000)
            dst_bytes = np.random.randint(500, 2000)
            logged_in = np.random.choice([0, 1])

        row = [
            duration,
            np.random.choice(['tcp', 'udp', 'icmp']),
            np.random.choice(['http', 'private', 'ftp_data', 'smtp']),
            np.random.choice(['SF', 'S0', 'REJ']),
            src_bytes,
            dst_bytes,
            0, 0, 0, 0, 0, logged_in, 0, 0, 0, 0, 0, 0, 0, 0, 0, 
            np.random.randint(1, 100), np.random.randint(1, 100), 
            0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0,
            255, 255, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
            label
        ]
        data.append(row)

    df = pd.DataFrame(data, columns=columns)
    df.to_csv('network_data.csv', index=False)
    print("Synthetic dataset 'network_data.csv' created successfully.")

if __name__ == "__main__":
    generate_synthetic_data()
