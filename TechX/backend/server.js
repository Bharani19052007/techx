const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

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

// Routes - load them after basic setup
console.log('Loading routes...');

try {
  app.use('/api/evaluation', require('./routes/evaluation'));
  console.log('✓ Evaluation routes loaded');
} catch (err) {
  console.error('✗ Failed to load evaluation routes:', err.message);
}

try {
  app.use('/api/auth', require('./routes/auth'));
  console.log('✓ Auth routes loaded');
} catch (err) {
  console.error('✗ Failed to load auth routes:', err.message);
}

try {
  app.use('/api/videos', require('./routes/videos'));
  console.log('✓ Video routes loaded');
} catch (err) {
  console.error('✗ Failed to load video routes:', err.message);
}

try {
  app.use('/api/dashboard', require('./routes/dashboard'));
  console.log('✓ Dashboard routes loaded');
} catch (err) {
  console.error('✗ Failed to load dashboard routes:', err.message);
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  
  // Try to connect to MongoDB after server starts
  if (process.env.MONGODB_URI) {
    mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => console.log('✅ MongoDB connected'))
    .catch(err => console.error('❌ MongoDB connection failed:', err.message));
  } else {
    console.log('⚠️  MONGODB_URI not found - some features may not work');
  }
});
