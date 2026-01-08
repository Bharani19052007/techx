const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/techx')
  .then(async () => {
    console.log('Connected to MongoDB');
    const Video = require('./models/Video');
    
    // Get one completed video to check analysis structure
    const video = await Video.findOne({ status: 'completed' }).lean();
    
    if (video) {
      console.log('Sample video analysis structure:');
      console.log('Title:', video.title);
      console.log('Analysis keys:', Object.keys(video.analysisResult || {}));
      
      if (video.analysisResult?.analysis) {
        console.log('Analysis sub-keys:', Object.keys(video.analysisResult.analysis));
        
        if (video.analysisResult.analysis.scores) {
          console.log('Scores available:', video.analysisResult.analysis.scores);
        } else {
          console.log('No scores found in analysis');
        }
        
        if (video.analysisResult.analysis.metrics) {
          console.log('Metrics available:', video.analysisResult.analysis.metrics);
        }
      }
    } else {
      console.log('No completed videos found');
    }
    
    process.exit(0);
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
