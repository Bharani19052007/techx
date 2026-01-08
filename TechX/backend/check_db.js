const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/techx')
  .then(async () => {
    console.log('Connected to MongoDB');
    const Video = require('./models/Video');
    
    // Find all videos
    const videos = await Video.find({}).lean();
    console.log('Total videos:', videos.length);
    
    // Show completed videos with their analysis structure
    const completedVideos = videos.filter(v => v.status === 'completed');
    console.log('Completed videos:', completedVideos.length);
    
    completedVideos.forEach((video, index) => {
      console.log(`Video ${index + 1}:`, {
        id: video._id,
        title: video.title,
        status: video.status,
        hasAnalysis: !!video.analysisResult,
        analysisKeys: video.analysisResult ? Object.keys(video.analysisResult) : [],
        scores: video.analysisResult?.scores
      });
    });
    
    process.exit(0);
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
