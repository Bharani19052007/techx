def rule_based_analysis(text: str) -> dict:
    text_lower = text.lower()
    words = text.split()
    word_count = len(words)
    sentence_count = text.count(".")

    example_keywords = ["example", "for example", "such as", "like"]
    has_example = any(k in text_lower for k in example_keywords)

    clarity = 60
    structure = 60
    examples = 40
    pace = 70

    # ----- Clarity -----
    if word_count > 15:
        clarity += 10
    if word_count > 30:
        clarity += 10

    # ----- Structure -----
    if sentence_count >= 2:
        structure += 10
    if sentence_count >= 3:
        structure += 10

    # ----- Examples -----
    if has_example:
        examples = 80

    # ----- Pace -----
    if word_count > 80:
        pace -= 10
    if word_count < 10:
        pace -= 15

    # ----- Weak points -----
    weak_points = []
    suggestions = []

    if not has_example:
        weak_points.append("No real-world example used")
        suggestions.append("Add a simple real-life example")

    if sentence_count < 2:
        weak_points.append("Explanation lacks structure")
        suggestions.append("Split explanation into multiple steps")

    if clarity < 70:
        suggestions.append("Use simpler language")

    return {
        "clarity": min(100, clarity),
        "structure": min(100, structure),
        "examples": examples,
        "pace": max(0, pace),
        "weak_points": weak_points,
        "suggestions": suggestions
    }
