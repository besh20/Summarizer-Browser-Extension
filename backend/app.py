import os
import requests
from flask import Flask, request, jsonify
from dotenv import load_dotenv
from flask_cors import CORS 

# Load environment variables from .env
load_dotenv()

app = Flask(__name__)
CORS(app)

# Get API key from environment
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

@app.route("/summarize", methods=["POST"])
def summarize():
    data = request.json
    text = data.get("text", "")
    if not text:
        return jsonify({"error": "No text provided"}), 400

    summary = call_groq_api(text)
    return jsonify({"summary": summary})

def call_groq_api(text):
    url = "https://api.groq.com/openai/v1/chat/completions"
    headers = {
        "Authorization": f"Bearer {GROQ_API_KEY}",
        "Content-Type": "application/json"
    }
    payload = {
        "model": "llama-3.1-8b-instant",  # You can swap with another Groq model
        "messages": [
            {"role": "system", "content": "Summarize the following text clearly and concisely."},
            {"role": "user", "content": text}
        ],
        "temperature": 0.3,
        "max_tokens": 200
    }

    response = requests.post(url, headers=headers, json=payload)
    if response.status_code == 200:
        return response.json()["choices"][0]["message"]["content"]
    else:
        return f"Error: {response.text}"

if __name__ == "__main__":
    app.run(port=5000, debug=True)
