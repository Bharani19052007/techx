const express = require('express');
const cors = require('cors');
const path = require('path');

// Create Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Basic route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Simple auth routes without middleware
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password required' });
  }

  // Simple mock response
  res.json({ 
    token: 'mock-token-' + Date.now(),
    user: {
      id: 'temp-user-id',
      name: 'Test User',
      email: email
    }
  });
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email and password required' });
  }

  // Simple mock response
  res.json({ 
    token: 'mock-token-' + Date.now(),
    user: {
      id: 'temp-user-' + Date.now(),
      name: name,
      email: email
    }
  });
});

app.get('/api/auth/me', (req, res) => {
  res.json({
    id: 'temp-user-id',
    name: 'Test User',
    email: 'test@example.com',
    createdAt: new Date().toISOString()
  });
});

// Simple dashboard route
app.get('/api/dashboard/stats', (req, res) => {
  res.json({
    totalVideos: 5,
    totalDuration: 1800,
    averageScore: 75,
    recentActivity: []
  });
});

// Simple video routes
app.get('/api/videos', (req, res) => {
  res.json([]);
});

app.post('/api/videos/upload', (req, res) => {
  res.status(201).json({
    message: 'Video uploaded successfully',
    video: {
      id: 'mock-video-' + Date.now(),
      title: req.body.title || 'Test Upload',
      filename: 'test-video.mp4',
      size: 1024000,
      status: 'processing',
      createdAt: new Date().toISOString()
    }
  });
});

app.get('/api/videos/:id', (req, res) => {
  res.json({
    id: req.params.id,
    title: 'Test Video',
    status: 'completed',
    analysisResult: {
      transcript: "In the case of like university classes, there are actually textbooks, there are lecture slides, there are course notes, the references are there and there's heaps of them. What's more important is that we are using the time we're spending on note-taking to get the information in our brain, because that's the thing that takes the longest time.",
      metrics: {
        wordCount: 156,
        sentenceCount: 6,
        avgWordsPerSentence: 26
      },
      scores: {
        clarity: 80,
        engagement: 80,
        pace: 70,
        overall: 76
      },
      ai_feedback: "This is a strong explanation. You could refine it further by adding a more intuitive real-world analogy or improving flow slightly."
    }
  });
});

// Load evaluation route
app.use('/api/evaluation', require('./routes/evaluation'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Minimal server running on port ${PORT}`);
  console.log(`📊 API endpoints available:`);
  console.log(`   POST /api/auth/login`);
  console.log(`   POST /api/auth/register`);
  console.log(`   GET /api/auth/me`);
  console.log(`   GET /api/dashboard/stats`);
  console.log(`   POST /api/videos/upload`);
  console.log(`   POST /api/evaluation/evaluate`);
});
