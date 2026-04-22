import pandas as pd
import numpy as np
import joblib
import os
from sklearn.preprocessing import StandardScaler
from catboost import CatBoostClassifier
from imblearn.over_sampling import SMOTE

# Get the directory where this script is located
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Load the training data
train_df = pd.read_csv(os.path.join(BASE_DIR, 'Dataset', 'train.csv'))

# Encode categorical columns
train_df['Stage_fear'] = (train_df['Stage_fear'] == 'Yes').astype(int)
train_df['Drained_after_socializing'] = (train_df['Drained_after_socializing'] == 'Yes').astype(int)
train_df['Personality'] = (train_df['Personality'] == 'Extrovert').astype(int)

# Remove id and target columns to get features
target_column = 'Personality'
X = train_df.drop(columns=['id', target_column], axis=1)
y = train_df[target_column]

# Fill NaN values
X = X.fillna(X.mean())

print("Features:", X.columns.tolist())
print("Shape of X:", X.shape)
print("Shape of y:", y.shape)
print("Data types:\n", X.dtypes)

# Apply SMOTE for oversampling if the dataset is imbalanced
imbalance_threshold = 0.40
target_distribution = y.value_counts(normalize=True)

if any(target_distribution < imbalance_threshold):
    print("\nApplying SMOTE to handle dataset imbalance.")
    smote = SMOTE(random_state=42)
    X, y = smote.fit_resample(X, y)
    print("Shape after SMOTE:", X.shape, y.shape)
else:
    print("\nSMOTE not applied as the dataset appears relatively balanced.")

# Scale the features
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Train the model with best parameters
final_model = CatBoostClassifier(
    learning_rate=0.1,
    max_depth=5,
    n_estimators=200,
    random_state=42
)
final_model.fit(X_scaled, y)

print("\nModel trained successfully!")

# Save the model and scaler
model_path = os.path.join(BASE_DIR, 'personality_model.pkl')
scaler_path = os.path.join(BASE_DIR, 'scaler.pkl')

joblib.dump(final_model, model_path)
joblib.dump(scaler, scaler_path)

print(f"Model saved to {model_path}")
print(f"Scaler saved to {scaler_path}")

# Test that the model loads correctly
print("\nTesting model loading...")
loaded_model = joblib.load(model_path)
loaded_scaler = joblib.load(scaler_path)
print("Model and scaler loaded successfully!")

# Test prediction
test_input = np.array([[5, 4, 3, 2, 3, 0, 1]]).reshape(1, -1)
test_scaled = loaded_scaler.transform(test_input)
test_pred = loaded_model.predict(test_scaled)
print(f"Test prediction: {'Extrovert' if test_pred[0] == 1 else 'Introvert'}")
