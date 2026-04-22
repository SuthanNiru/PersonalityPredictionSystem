# Personality Predictor - React Frontend

A React-based web application that predicts whether you are an introvert or extrovert based on behavioral characteristics.

## Project Structure

```
Frontend/
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Footer.js
│   │   └── PredictorForm.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── public/
│   └── index.html
├── app.py (Flask backend)
├── personality_model.pkl (ML model)
├── scaler.pkl (Feature scaler)
├── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- Python 3.7+
- pip (Python package manager)

### Step 1: Install Python Dependencies

Install Flask and CORS support for the backend:

```bash
pip install flask flask-cors numpy joblib
```

### Step 2: Install Node Dependencies

Install React and development dependencies:

```bash
npm install
```

### Step 3: Start the Flask Backend

In a terminal, run:

```bash
python app.py
```

The Flask server will run on `http://localhost:5000`

### Step 4: Start the React Frontend

In another terminal, run:

```bash
npm start
```

The React app will open at `http://localhost:3000`

## Features

- **Interactive Form**: Input 7 personality indicators:
  - Time spent alone (hours/day)
  - Social event attendance (per week)
  - Going outside (times/week)
  - Friends circle size
  - Post frequency (per week)
  - Stage fear (Yes/No)
  - Feeling drained after socializing (Yes/No)

- **Real-time Prediction**: Get instant personality classification (Introvert/Extrovert)
- **Responsive Design**: Works on desktop and mobile devices
- **Professional UI**: Built with Tailwind CSS

## How It Works

1. User fills out the personality questionnaire
2. React form submits data to Flask backend via POST request
3. Flask backend scales the input using the pre-trained scaler
4. ML model makes prediction on scaled data
5. Result is returned to React frontend and displayed to user

## Model Details

- **Model**: `personality_model.pkl` (trained ML model)
- **Scaler**: `scaler.pkl` (StandardScaler for feature normalization)
- **Output**: Binary classification (0 = Introvert, 1 = Extrovert)

## Building for Production

To create a production build:

```bash
npm run build
```

This creates an optimized build in the `build/` folder.

## Troubleshooting

### CORS Error
Make sure Flask is running with CORS enabled. The `app.py` already includes `CORS(app)`.

### Model Not Found Error
Ensure `personality_model.pkl` and `scaler.pkl` are in the same directory as `app.py`.

### Connection Refused
Make sure Flask backend is running on `http://localhost:5000` before starting React.

## License

© 2025 Personality Predictor. All rights reserved.
