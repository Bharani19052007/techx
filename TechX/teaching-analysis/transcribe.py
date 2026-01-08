import whisper
import sys
import json

def transcribe_audio(audio_path):
    try:
        # Load the smallest free model
        model = whisper.load_model("base")
        
        # Transcribe the audio
        result = model.transcribe(audio_path)
        
        # Return just the text
        return result["text"]
    except Exception as e:
        print(f"Error: {str(e)}", file=sys.stderr)
        return None

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(json.dumps({"error": "Audio path required"}))
        sys.exit(1)
    
    audio_path = sys.argv[1]
    transcript = transcribe_audio(audio_path)
    
    if transcript:
        print(json.dumps({"transcript": transcript}))
    else:
        print(json.dumps({"error": "Transcription failed"}))
