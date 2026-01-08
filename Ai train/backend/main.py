from fastapi import FastAPI
from pydantic import BaseModel
from analysis import rule_based_analysis
from llm import generate_ai_feedback

app = FastAPI()

class TeachingInput(BaseModel):
    transcript: str

@app.post("/evaluate")
def evaluate(data: TeachingInput):
    # Rule-based evaluation
    rules = rule_based_analysis(data.transcript)

    # Final score calculation
    final_score = round(
        0.35 * rules["clarity"] +
        0.30 * rules["structure"] +
        0.25 * rules["examples"] +
        0.10 * rules["pace"]
    )

    # Score-aware AI feedback
    ai_feedback = generate_ai_feedback(final_score)

    return {
        **rules,
        "final_score": final_score,
        "ai_feedback": ai_feedback
    }
