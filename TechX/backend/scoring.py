# scoring.py
def calculate_final_score(scores):
    return round(
        0.4 * scores["clarity"] +
        0.3 * scores["structure"] +
        0.2 * scores["examples"] +
        0.1 * scores["pace"]
    )
