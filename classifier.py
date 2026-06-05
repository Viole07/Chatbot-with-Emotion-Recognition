import os
import json
import urllib.request
import urllib.error

# Load environment variables from .env file manually to keep it zero-dependency
def load_dotenv():
    if os.path.exists('.env'):
        with open('.env', 'r') as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith('#') and '=' in line:
                    key, val = line.split('=', 1)
                    os.environ[key.strip()] = val.strip()

load_dotenv()

API_KEY = os.getenv('VITE_GEMINI_API_KEY')
MODEL_NAME = 'gemini-2.5-flash'
API_URL = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL_NAME}:generateContent?key={API_KEY}"

# JSON Schema for Gemini
RESPONSE_SCHEMA = {
  "type": "OBJECT",
  "properties": {
    "emotion": {
      "type": "STRING",
      "description": "The primary underlying emotion (e.g., Joy, Frustration, Curiosity, Confusion, Anger, Neutral)."
    },
    "sentiment": {
      "type": "STRING",
      "enum": ["Positive", "Negative", "Neutral"],
      "description": "Categorize strictly as Positive, Negative, or Neutral."
    },
    "intent": {
      "type": "STRING",
      "description": "A brief classification of what the user is trying to achieve (e.g., Seeking Help, Providing Feedback, General Inquiry, Greeting)."
    },
    "response": {
      "type": "STRING",
      "description": "A helpful, professional, and empathetic chatbot reply tailored to the user's specific emotion and intent."
    }
  },
  "required": ["emotion", "sentiment", "intent", "response"]
}

def classify_text(text):
    if not API_KEY:
        return {
            "error": "Gemini API Key missing! Please set VITE_GEMINI_API_KEY in your .env file."
        }

    payload = {
        "contents": [
            {
                "parts": [
                    {"text": text}
                ]
            }
        ],
        "generationConfig": {
            "responseMimeType": "application/json",
            "responseSchema": RESPONSE_SCHEMA,
            "temperature": 0.1
        },
        "systemInstruction": {
            "parts": [
                {
                    "text": "You are an advanced Emotion and Intent Classification API. Analyze the input text and return a strictly formatted JSON response. Do not include markdown code blocks or conversational filler. Extract: 'emotion', 'sentiment', 'intent', and 'response'. Keep the chatbot reply empathetic and direct."
                }
            ]
        }
    }

    try:
        req = urllib.request.Request(
            API_URL,
            data=json.dumps(payload).encode('utf-8'),
            headers={'Content-Type': 'application/json'},
            method='POST'
        )
        with urllib.request.urlopen(req) as response:
            res_data = json.loads(response.read().decode('utf-8'))
            text_response = res_data['candidates'][0]['content']['parts'][0]['text']
            return json.loads(text_response.strip())
    except urllib.error.HTTPError as e:
        return {"error": f"API HTTP Error {e.code}: {e.read().decode('utf-8')}"}
    except Exception as e:
        return {"error": f"Connection Error: {str(e)}"}

def main():
    print("==========================================================")
    print("  Jhamobi Emotion & Intent Classifier Chatbot (Python CLI) ")
    print("==========================================================")
    
    if not API_KEY:
        print("WARNING: VITE_GEMINI_API_KEY is not set in your .env file.")
        print("Please edit your .env file and restart the script.\n")
        return

    print("Type a message below to classify it. Type 'exit' or 'quit' to end.\n")

    while True:
        try:
            user_input = input("You: ").strip()
            if not user_input:
                continue
            if user_input.lower() in ['exit', 'quit']:
                print("\nGoodbye!")
                break

            print("\nAnalyzing message via Gemini API...")
            result = classify_text(user_input)

            if "error" in result:
                print(f"Error: {result['error']}\n")
            else:
                print("\n--- API Response Payload ---")
                print(json.dumps(result, indent=2))
                print("----------------------------\n")
                print(f"Bot: {result['response']}\n")

        except KeyboardInterrupt:
            print("\nGoodbye!")
            break

if __name__ == "__main__":
    main()
