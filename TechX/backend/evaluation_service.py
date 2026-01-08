from fastapi import FastAPI
from pydantic import BaseModel
import sys
import json
from teaching_analysis import rule_based_analysis
from ai_feedback import generate_ai_feedback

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

# CLI support for Express backend integration
if __name__ == "__main__":
    if len(sys.argv) > 1:
        transcript = sys.argv[1]
        
        # Rule-based evaluation
        rules = rule_based_analysis(transcript)

        # Final score calculation
        final_score = round(
            0.35 * rules["clarity"] +
            0.30 * rules["structure"] +
            0.25 * rules["examples"] +
            0.10 * rules["pace"]
        )

        # Score-aware AI feedback
        ai_feedback = generate_ai_feedback(final_score)

        result = {
            **rules,
            "final_score": final_score,
            "ai_feedback": ai_feedback
        }
        
        print(json.dumps(result))
    else:
        import uvicorn
        uvicorn.run(app, host="0.0.0.0", port=8000)
