import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import accuracy_score, mean_squared_error, r2_score
import joblib
import os

# Create directories if not exist
# Ensure we save models relative to THIS script, not CWD
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, '../models')
os.makedirs(MODEL_DIR, exist_ok=True)

def generate_synthetic_data(n_samples=1000):
    np.random.seed(42)
    
    # Features - Adjusted to ensure mix of Pass/Fail
    attendance = np.random.uniform(40, 100, n_samples) # Some low attendance
    assignment = np.random.uniform(20, 100, n_samples) 
    quiz = np.random.uniform(20, 100, n_samples)
    midterm = np.random.uniform(20, 100, n_samples)
    study_hours = np.random.uniform(0, 12, n_samples) # Some study very little
    prev_gpa = np.random.uniform(1.0, 4.0, n_samples) # Wider range of GPA
    
    # Target (Final Score) Generation with some logic + noise
    # Formula: weighted sum of features + noise
    # Adjusted weights to make it harder to pass easily without effort
    final_score = (
        0.1 * attendance + 
        0.15 * assignment + 
        0.15 * quiz + 
        0.25 * midterm + 
        2.0 * study_hours + 
        8.0 * prev_gpa + 
        np.random.normal(0, 8, n_samples) # More noise
    )
    
    # Clip final score to 0-100
    final_score = np.clip(final_score, 0, 100)
    
    # Target (Pass/Fail)
    passed = (final_score >= 50).astype(int)
    
    df = pd.DataFrame({
        'attendance_rate': attendance,
        'assignment_score': assignment,
        'quiz_score': quiz,
        'midterm_score': midterm,
        'study_hours': study_hours,
        'previous_gpa': prev_gpa,
        'final_score': final_score,
        'passed': passed
    })
    
    return df

def train():
    DATA_PATH = os.path.join(BASE_DIR, 'student_data.csv')
    
    if os.path.exists(DATA_PATH):
        print(f"Loading real data from {DATA_PATH}...")
        df = pd.read_csv(DATA_PATH)
        # Ensure we have the required columns for training
        expected_cols = ['Attendance', 'Assignment', 'Quiz', 'Midterm', 'StudyHours', 'PreviousGPA', 'FinalScore', 'Passed']
        
        # Mapping common variations if needed, or just relying on user to match schema.
        # For now, let's assume the user's CSV might have different headers, so we might need to inspect it first.
        # But per plan, I'll just load it. If headers are different, I might need to map them.
        # Let's inspect the CSV header first in a separate step?
        # Actually, best to just Try loading.
    else:
        print("Real data not found. Generating synthetic data...")
        df = generate_synthetic_data()
    
    # Map columns to expected internal names if they differ
    # My internal logic expects: 'attendance_rate', 'assignment_score', 'quiz_score', 'midterm_score', 'study_hours', 'previous_gpa', 'final_score', 'passed'
    
    # Let's check headers of the new file first before writing blind logic.
    # So I will pause this edit and just do the copy first.

    y_reg = df['final_score']
    y_cls = df['passed']
    
    # Split data
    X_train, X_test, y_reg_train, y_reg_test, y_cls_train, y_cls_test = train_test_split(
        X, y_reg, y_cls, test_size=0.2, random_state=42
    )
    
    # Scaling
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # 1. Regression Model (Random Forest)
    print("Training Regression Model (Random Forest)...")
    reg_model = RandomForestRegressor(n_estimators=100, random_state=42)
    reg_model.fit(X_train_scaled, y_reg_train)
    
    y_reg_pred = reg_model.predict(X_test_scaled)
    mse = mean_squared_error(y_reg_test, y_reg_pred)
    r2 = r2_score(y_reg_test, y_reg_pred)
    print(f"Regression MSE: {mse:.2f}, R2: {r2:.2f}")
    
    # 2. Classification Model (Logistic Regression)
    print("Training Classification Model (Logistic Regression)...")
    cls_model = LogisticRegression()
    cls_model.fit(X_train_scaled, y_cls_train)
    
    y_cls_pred = cls_model.predict(X_test_scaled)
    acc = accuracy_score(y_cls_test, y_cls_pred)
    print(f"Classification Accuracy: {acc:.2f}")
    
    # Save Artifacts
    print("Saving models...")
    joblib.dump(scaler, os.path.join(MODEL_DIR, 'scaler.joblib'))
    joblib.dump(reg_model, os.path.join(MODEL_DIR, 'rf_regressor.joblib'))
    joblib.dump(cls_model, os.path.join(MODEL_DIR, 'log_classifier.joblib'))
    print(f"Done. Models saved to {MODEL_DIR}")

if __name__ == "__main__":
    train()
