/**
 * Gemini API Integration for Emotion and Intent Classification
 */

const MODEL_NAME = 'gemini-2.5-flash';
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent`;

// JSON schema to enforce correct fields and types
const responseSchema = {
  type: "OBJECT",
  properties: {
    emotion: {
      type: "STRING",
      description: "The primary underlying emotion conveyed in the text (e.g., Joy, Frustration, Curiosity, Confusion, Anger, Neutral)."
    },
    sentiment: {
      type: "STRING",
      enum: ["Positive", "Negative", "Neutral"],
      description: "Categorize strictly as Positive, Negative, or Neutral."
    },
    intent: {
      type: "STRING",
      description: "A brief classification of what the user is trying to achieve (e.g., Seeking Help, Providing Feedback, General Inquiry, Greeting)."
    },
    response: {
      type: "STRING",
      description: "A helpful, professional, and empathetic chatbot reply tailored to the user's specific emotion and intent."
    }
  },
  required: ["emotion", "sentiment", "intent", "response"]
};

export async function classifyTextWithGemini(text) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error('Gemini API Key is not configured. Please add VITE_GEMINI_API_KEY to your .env file.');
  }

  const payload = {
    contents: [
      {
        parts: [
          { text: text }
        ]
      }
    ],
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: responseSchema,
      temperature: 0.1
    },
    systemInstruction: {
      parts: [
        {
          text: "You are an advanced Emotion and Intent Classification API. Your task is to analyze the user's input text and return a strictly formatted JSON response. You must not include markdown formatting, code blocks, or conversational filler in your output. You must extract and generate the following four fields: 'emotion', 'sentiment', 'intent', and 'response'. Keep the chatbot reply empathetic, direct, and constructive."
        }
      ]
    }
  };

  try {
    const response = await fetch(`${API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData.error?.message || `HTTP error! status: ${response.status}`;
      throw new Error(errorMessage);
    }

    const data = await response.json();
    const textResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!textResponse) {
      throw new Error('Received an empty response from Gemini API.');
    }

    const parsedJson = JSON.parse(textResponse.trim());
    
    // Ensure all fields exist
    return {
      emotion: parsedJson.emotion || 'Neutral',
      sentiment: parsedJson.sentiment || 'Neutral',
      intent: parsedJson.intent || 'General Inquiry',
      response: parsedJson.response || "I understand. How can I assist you further?"
    };

  } catch (error) {
    console.error('Gemini Classification API Error:', error);
    throw error;
  }
}
