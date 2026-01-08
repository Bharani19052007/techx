# OpenAI Whisper API Setup

## Step 1: Get Your OpenAI API Key
1. Go to https://platform.openai.com/api-keys
2. Sign in or create an OpenAI account
3. Click "Create new secret key"
4. Copy the API key (it starts with "sk-")

## Step 2: Add API Key to .env File
Open the `.env` file in this directory and replace:
```
OPENAI_API_KEY=your_openai_api_key_here
```

With:
```
OPENAI_API_KEY=sk-your-actual-api-key-here
```

## Step 3: Restart the Backend Server
```bash
npm run server
```

## Step 4: Test Video Transcription
1. Upload a video through the web interface
2. The system will now use real OpenAI Whisper transcription
3. Check the console logs for "Transcribing audio with OpenAI Whisper..."

## Cost Information
- OpenAI Whisper costs $0.006 per minute of audio
- 1 hour of video = ~$0.36
- Minimum charge is per minute

## Troubleshooting
- If API key is invalid, it will fall back to mock transcription
- Check console logs for error messages
- Ensure your OpenAI account has sufficient credits
