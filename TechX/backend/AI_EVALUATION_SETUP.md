# AI Teaching Evaluation System Setup

## Overview
This system provides AI-powered teaching evaluation with scoring and improvement feedback.

## Features
- **Rule-based Analysis**: Evaluates clarity, structure, examples, and pace
- **AI Feedback**: Score-aware improvement suggestions using Groq LLM
- **Hybrid Scoring**: Combines rule-based and AI evaluation
- **REST API**: Integrated with Express backend

## Setup Instructions

### 1. Install Python Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Environment Variables
Add to your `.env` file:
```
GROQ_API_KEY=your_groq_api_key_here
```

### 3. API Endpoints

#### Evaluate Teaching Transcript
- **POST** `/api/evaluation/evaluate`
- **Body**: `{ "transcript": "Your teaching transcript here" }`
- **Response**:
```json
{
  "clarity": 75,
  "structure": 80,
  "examples": 70,
  "pace": 85,
  "final_score": 77,
  "weak_points": ["No real-world example used"],
  "suggestions": ["Add a simple real-life example"],
  "ai_feedback": "This is a strong explanation. You could refine it further by adding a more intuitive real-world analogy..."
}
```

### 4. Scoring System
- **Clarity (35%)**: Language simplicity and word count
- **Structure (30%)**: Sentence organization and flow
- **Examples (25%)**: Use of real-world examples
- **Pace (10%)**: Appropriate length and speed

### 5. Running the Service

#### Option A: Integrated with Express (Recommended)
The Python service is called automatically by the Express backend.

#### Option B: Standalone FastAPI
```bash
cd backend
python evaluation_service.py
# Runs on http://localhost:8000
```

## Testing
```bash
# Test the evaluation endpoint
curl -X POST http://localhost:5000/api/evaluation/evaluate \
  -H "Content-Type: application/json" \
  -d '{"transcript": "Today I will teach you about photosynthesis. Plants use sunlight to convert carbon dioxide into oxygen. For example, trees do this every day."}'
```

## File Structure
```
backend/
├── evaluation_service.py    # Main FastAPI service
├── teaching_analysis.py    # Rule-based analysis
├── ai_feedback.py          # AI feedback generation
├── scoring.py             # Final score calculation
├── requirements.txt       # Python dependencies
└── routes/evaluation.js   # Express integration
```
