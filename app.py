from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import numpy as np
import joblib
import warnings
import os

warnings.filterwarnings("ignore")

# Get the directory where app.py is located
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Load model and scaler
model = joblib.load(os.path.join(BASE_DIR, 'personality_model.pkl'))
scaler = joblib.load(os.path.join(BASE_DIR, 'scaler.pkl'))

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

@app.route('/', methods=['GET', 'POST'])
def index():
    if request.method == 'POST':
        try:
            data = request.json

            # Collect all 7 features in the same order as training data
            features = [
                float(data['Time_spent_Alone']),
                float(data['Social_event_attendance']),
                float(data['Going_outside']),
                float(data['Friends_circle_size']),
                float(data['Post_frequency']),
                int(data['Stage_fear']),  # 0 or 1
                int(data['Drained_after_socializing'])  # 0 or 1
            ]

            # Convert to numpy array and reshape for scaler
            input_data = np.array(features).reshape(1, -1)

            # Scale the input data
            scaled_data = scaler.transform(input_data)

            # Predict
            prediction = model.predict(scaled_data)[0]
            personality = "Extrovert" if prediction == 1 else "Introvert"

            return jsonify({'personality': personality, 'label': int(prediction)})

        except Exception as e:
            return jsonify({'error': str(e)})

    return render_template('personality.html')

if __name__ == '__main__':
    app.run(debug=True)