from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
from model import TrigramModel

app = Flask(__name__)
CORS(app)

# 🔥 Load trained model
with open("trigram_model.pkl", "rb") as f:
    model_data = pickle.load(f)

model = TrigramModel()
model.model = model_data


@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    input_text = data.get("text", "").lower().split()

    if len(input_text) < 2:
        return jsonify({"predictions": []})

    w1, w2 = input_text[-2], input_text[-1]
    predictions = model.predict(w1, w2)

    return jsonify({"predictions": predictions})


if __name__ == "__main__":
    app.run(debug=True)
