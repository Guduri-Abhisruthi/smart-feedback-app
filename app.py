from flask import Flask, request, jsonify
from pymongo import MongoClient
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# MongoDB connection
client = MongoClient("PASTE_YOUR_MONGODB_ATLAS_URL_HERE")
db = client["smartFeedbackDB"]
collection = db["feedbacks"]

@app.route("/submit-feedback", methods=["POST"])
def submit_feedback():
    data = request.json
    collection.insert_one(data)
    return jsonify({"message": "Feedback saved successfully"})

if __name__ == "__main__":
    app.run(debug=True)
