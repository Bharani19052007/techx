const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/techx')
  .then(async () => {
    console.log('Connected to MongoDB');
    const Video = require('./models/Video');
    
    // Get one completed video and show its full analysis structure
    const video = await Video.findOne({ status: 'completed' }).lean();
    
    if (video && video.analysisResult) {
      console.log('Video ID:', video._id);
      console.log('Title:', video.title);
      console.log('AnalysisResult keys:', Object.keys(video.analysisResult));
      console.log('Analysis field:', JSON.stringify(video.analysisResult.analysis, null, 2));
    } else {
      console.log('No completed video found');
    }
    
    process.exit(0);
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
