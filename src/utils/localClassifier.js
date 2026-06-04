/**
 * Smart Heuristic Local Classifier
 * Simulates the Emotion and Intent Classification API offline.
 */

const PRESETS = [
  {
    keywords: ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon'],
    emotion: 'Joy',
    sentiment: 'Positive',
    intent: 'Greetings',
    response: "Hello! It's wonderful to connect with you today. How can I help you explore or build today?"
  },
  {
    keywords: ['frustrated', 'annoyed', 'stuck', 'not working', 'broken', 'fail', 'error', 'bug', 'useless', 'slow'],
    emotion: 'Frustration',
    sentiment: 'Negative',
    intent: 'Reporting an Issue',
    response: "I completely understand how frustrating it is when technology doesn't behave. Let me help you troubleshoot and resolve this issue step-by-step."
  },
  {
    keywords: ['angry', 'hate', 'terrible', 'worst', 'garbage', 'trash', 'horrible', 'ridiculous'],
    emotion: 'Anger',
    sentiment: 'Negative',
    intent: 'Submitting a Complaint',
    response: "I'm really sorry to hear you've had such a bad experience. Your feedback is extremely important, and I want to make things right. Let's look into this immediately."
  },
  {
    keywords: ['how do I', 'can you tell me', 'what is', 'why does', 'how to', 'curious', 'wondering', 'tell me about'],
    emotion: 'Curiosity',
    sentiment: 'Neutral',
    intent: 'Seeking Help',
    response: "That's an excellent question! I'm happy to help explain how that works. Let me lay out the details for you clearly."
  },
  {
    keywords: ['confused', 'don\'t understand', 'what do you mean', 'lost', 'help me understand', 'where is', 'which'],
    emotion: 'Confusion',
    sentiment: 'Neutral',
    intent: 'General Inquiry',
    response: "No worries at all! It can be a lot to take in. Let me break it down into simpler terms to help clear things up for you."
  },
  {
    keywords: ['love', 'great', 'awesome', 'amazing', 'perfect', 'cool', 'thanks', 'thank you', 'helpful'],
    emotion: 'Joy',
    sentiment: 'Positive',
    intent: 'Providing Feedback',
    response: "Thank you so much for the kind words! Hearing that makes my day. I'm thrilled to be of service!"
  }
];

export function classifyTextLocal(text) {
  const cleanText = text.toLowerCase().trim();

  if (!cleanText) {
    return {
      emotion: 'Neutral',
      sentiment: 'Neutral',
      intent: 'General Inquiry',
      response: "Please write something so I can help analyze your input!"
    };
  }

  // 1. Look for keyword preset match
  for (const preset of PRESETS) {
    if (preset.keywords.some(kw => cleanText.includes(kw))) {
      return {
        emotion: preset.emotion,
        sentiment: preset.sentiment,
        intent: preset.intent,
        response: preset.response
      };
    }
  }

  // 2. Fallback Heuristics
  let emotion = 'Curiosity';
  let sentiment = 'Neutral';
  let intent = 'General Inquiry';
  let response = "Thank you for reaching out. Let me look into that and provide the best assistance possible.";

  // Question structure
  const isQuestion = cleanText.endsWith('?') || cleanText.startsWith('why') || cleanText.startsWith('how') || cleanText.startsWith('what');
  const hasExclamation = cleanText.includes('!');

  if (isQuestion) {
    emotion = 'Curiosity';
    sentiment = 'Neutral';
    intent = 'Seeking Help';
    response = "I see you have a question. Let's delve into that and find the answers you need!";
  } else if (hasExclamation) {
    // Check if exclamation is positive or negative
    const negativeWords = ['bad', 'wrong', 'no', 'stop', 'failed', 'cannot', 'cant', 'wont'];
    const hasNegative = negativeWords.some(w => cleanText.includes(w));
    if (hasNegative) {
      emotion = 'Frustration';
      sentiment = 'Negative';
      intent = 'Reporting an Issue';
      response = "I detect some frustration here. Let's take a deep breath and work together to get this resolved.";
    } else {
      emotion = 'Joy';
      sentiment = 'Positive';
      intent = 'Providing Feedback';
      response = "I love the enthusiasm! Let's channel that positive energy into getting things done.";
    }
  } else {
    // Standard statement
    const positiveWords = ['good', 'fine', 'ok', 'yes', 'sure', 'glad', 'happy'];
    const negativeWords = ['sad', 'bad', 'sorry', 'dislike', 'pain', 'hard', 'difficult'];

    const hasPos = positiveWords.some(w => cleanText.includes(w));
    const hasNeg = negativeWords.some(w => cleanText.includes(w));

    if (hasPos) {
      emotion = 'Joy';
      sentiment = 'Positive';
      intent = 'General Inquiry';
      response = "That sounds great! I'm glad to hear it. Let me know if there's anything else you need.";
    } else if (hasNeg) {
      emotion = 'Frustration';
      sentiment = 'Negative';
      intent = 'Seeking Help';
      response = "I understand you're facing some difficulties. Let's see what we can do to make this easier for you.";
    }
  }

  return { emotion, sentiment, intent, response };
}
