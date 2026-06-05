# Jhamobi Chatbot - Emotion & Intent Classification System

An advanced chatbot system built as part of the internship selection process for **JhaMobi Technologies**. It implements a dual-mode classification pipeline: a command-line Python utility and a premium React + Vite glassmorphic web dashboard, both powered by the **Google Gemini API** (`gemini-2.5-flash`) with structured JSON schema constraints.

---

## Project Components

This repository contains two core implementations:

1. **Python CLI Chatbot (`classifier.py`)**:
   - A zero-dependency script utilizing standard library modules (`urllib.request`) to load `.env` variables and make secure API queries.
   - Restricts the LLM response to a strict JSON structure containing the classified fields: `"emotion"`, `"sentiment"`, `"intent"`, and `"response"`.
   - Runs interactively in the terminal.
   
2. **React Web Dashboard (`src/`)**:
   - A modern, responsive user interface styled with custom Vanilla CSS glassmorphism.
   - Includes an **API Inspector Console** that parses the underlying JSON payload and visualizes confidence gauges/sentiment trends in real-time.
   - Features **Quick Scenario Chips** to trigger preset emotional statements (Joy, Frustration, Anger, Curiosity, Confusion).
   - Includes a **Conversation Analytics Tab** with SVG-based ratio graphs aggregating metrics over the active chat history.

---

## How to Set Up & Run

### 1. API Configuration
Create a `.env` file in the root directory (already ignored in `.gitignore`) and insert your Gemini API Key:
```env
VITE_GEMINI_API_KEY=your_actual_gemini_api_key_here
```

### 2. Run the Python CLI Chatbot (Zero Dependencies)
Simply execute the script with python:
```bash
python classifier.py
```
Type any statement and hit Enter to inspect the parsed classification JSON payload and chatbot reply.

### 3. Run the React Web Dashboard
Install npm dependencies and launch the Vite local dev server:
```bash
npm install
npm run dev
```
Open **`http://localhost:5173/`** in your browser to experience the dashboard.

---

## Core Classification Schema
For every user input, the system requests and parses the following structured fields:
- `"emotion"`: The primary underlying emotion conveyed (e.g. *Joy, Frustration, Curiosity, Confusion, Anger*).
- `"sentiment"`: Sentiment rating categorized strictly as *Positive*, *Negative*, or *Neutral*.
- `"intent"`: Classification of what the user is trying to achieve (e.g. *Seeking Help, Providing Feedback, General Inquiry*).
- `"response"`: An empathetic chatbot reply tailored directly to the detected emotion and intent.
