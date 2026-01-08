from collections import Counter
import json
import sys

def analyze_teaching(text):
    analysis = {
        "metrics": {},
        "confusion_points": [],
        "warnings": []
    }

    words = text.split()
    sentences = text.split(".")

    # Pace (simple heuristic)
    if len(words) / max(len(sentences), 1) > 12:
        analysis["metrics"]["pace"] = "fast"
        analysis["warnings"].append("Too fast explanation")
    else:
        analysis["metrics"]["pace"] = "normal"

    # Topic jump detection
    if "merge sort" in text.lower() and "recursion" in text.lower():
        analysis["confusion_points"].append({
            "timestamp": "01:20",
            "reason": "Topic jump without proper transition"
        })

    # Overload explanation check
    if len(sentences) > 8:
        analysis["warnings"].append("Overloaded explanation")

    # Missing basic definition check
    if len(sentences) > 0 and "is" not in sentences[0].lower():
        analysis["warnings"].append("Missing basic definition")

    # Repeated phrase detection
    common = Counter(words)
    for word, count in common.items():
        if count > 5:
            analysis["warnings"].append(f"Repeated phrase: {word}")
            break

    return analysis
if __name__ == "__main__":
    # Check if text is provided as command line argument
    if len(sys.argv) > 1:
        text = sys.argv[1]
    else:
        # Fallback to file input
        with open("sample_input.txt") as f:
            text = f.read()

    result = analyze_teaching(text)
    print(json.dumps(result, indent=2))
    
    # Also save to file if using file input
    if len(sys.argv) <= 1:
        with open("output.json", "w") as f:
            json.dump(result, f, indent=2)
