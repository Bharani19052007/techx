# Google Cloud Speech-to-Text Setup (FREE)

## Step 1: Create Google Cloud Account
1. Go to https://console.cloud.google.com/
2. Sign in with your Google account
3. Create a new project or use existing one

## Step 2: Enable Speech-to-Text API
1. Go to https://console.cloud.google.com/apis/library/speech.googleapis.com
2. Select your project
3. Click "Enable"

## Step 3: Create Service Account
1. Go to https://console.cloud.google.com/iam-admin/serviceaccounts
2. Click "Create Service Account"
3. Name: "techx-transcription"
4. Click "Create and Continue"
5. Role: "Cloud Speech-to-Text API User"
6. Click "Done"

## Step 4: Generate Credentials JSON
1. Find your service account in the list
2. Click on the email address
3. Go to "Keys" tab
4. Click "Add Key" → "Create new key"
5. Select "JSON"
6. Download the JSON file

## Step 5: Add Credentials to Backend
1. Rename the downloaded JSON file to `google-credentials.json`
2. Place it in: `d:\backup\Downloads\TechX\TechX\backend\google-credentials.json`

## Step 6: Restart Backend Server
```bash
npm run server
```

## Free Tier Limits
- **60 minutes per month** of audio transcription
- Perfect for testing and small projects
- Much more generous than OpenAI's free tier

## How It Works Now
1. **First tries**: OpenAI Whisper (if you have credits)
2. **Fallback**: Google Speech-to-Text (60 free minutes/month)
3. **Final fallback**: Mock transcription (for testing)

The system will automatically use Google Speech-to-Text when OpenAI fails!
