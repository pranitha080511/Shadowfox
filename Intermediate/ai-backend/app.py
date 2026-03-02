from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd

# Create Flask app FIRST
app = Flask(__name__)
CORS(app)

# Load trained model
model = joblib.load("model/loan_model.pkl")



@app.route("/")
def home():
    return "Loan Prediction API Running"


@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()

    try:
        input_df = pd.DataFrame([data])

        # Encode categorical features
        input_df["Gender"] = input_df["Gender"].map({"Male": 1, "Female": 0})
        input_df["Married"] = input_df["Married"].map({"Yes": 1, "No": 0})
        input_df["Education"] = input_df["Education"].map({"Graduate": 1, "Not Graduate": 0})
        input_df["Self_Employed"] = input_df["Self_Employed"].map({"Yes": 1, "No": 0})
        input_df["Property_Area"] = input_df["Property_Area"].map({
            "Urban": 2,
            "Semiurban": 1,
            "Rural": 0
        })

        # Convert numeric
        numeric_cols = [
            "Dependents",
            "ApplicantIncome",
            "CoapplicantIncome",
            "LoanAmount",
            "Loan_Amount_Term",
            "Credit_History"
        ]

        for col in numeric_cols:
            input_df[col] = pd.to_numeric(input_df[col])

        # Ensure correct feature order
        feature_order = [
            "Gender",
            "Married",
            "Dependents",
            "Education",
            "Self_Employed",
            "ApplicantIncome",
            "CoapplicantIncome",
            "LoanAmount",
            "Loan_Amount_Term",
            "Credit_History",
            "Property_Area"
        ]

        input_df = input_df[feature_order]

        prediction = model.predict(input_df)[0]
        probability = model.predict_proba(input_df)[0][1]

        result = "Approved" if prediction == 1 else "Rejected"

        return jsonify({
            "prediction": result,
            "confidence": float(probability)
        })

    except Exception as e:
        return jsonify({"error": str(e)})
if __name__ == "__main__":
    app.run(debug=True) 