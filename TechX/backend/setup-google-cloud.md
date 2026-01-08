# Google Cloud Speech-to-Text Setup Instructions

## Quick Setup Steps:

1. **Create Google Cloud Project**
   - Go to https://console.cloud.google.com/
   - Create new project or select existing

2. **Enable Speech-to-Text API**
   - Go to "APIs & Services" → "Library"
   - Search "Cloud Speech-to-Text API"
   - Click "Enable"

3. **Create Service Account**
   - Go to "IAM & Admin" → "Service Accounts"
   - Click "Create Service Account"
   - Give it a name (e.g., "techx-transcriber")
   - Click "Create and Continue"
   - Skip roles for now
   - Click "Done"

4. **Generate Credentials**
   - Find your service account in the list
   - Click on it → "Keys" tab
   - "Add Key" → "Create new key"
   - Select "JSON"
   - Download the file

5. **Replace Credentials File**
   - Copy the downloaded JSON content
   - Replace everything in `google-credentials.json`

6. **Test the Setup**
   - Restart your backend server
   - Upload a video to test transcription

## Alternative: Use OpenAI with Different Key
If you have another OpenAI API key with available quota:
1. Update the OPENAI_API_KEY in .env file
2. Restart the server

## Current Status
- ✅ Audio extraction working
- ✅ Analysis working  
- ⚠️ Need valid API credentials for transcription
- ⚠️ Using enhanced mock transcript
