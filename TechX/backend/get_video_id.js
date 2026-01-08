const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/techx')
  .then(async () => {
    console.log('Connected to MongoDB');
    const Video = require('./models/Video');
    
    // Get a completed video with analysis
    const video = await Video.findOne({ status: 'completed' }).sort({ createdAt: -1 });
    
    if (video) {
      console.log('Latest completed video:');
      console.log('ID:', video._id.toString());
      console.log('Title:', video.title);
      console.log('Status:', video.status);
      console.log('Has analysis:', !!video.analysisResult);
      
      if (video.analysisResult?.analysis?.scores) {
        console.log('Scores:', video.analysisResult.analysis.scores);
      }
      
      console.log('\nNavigate to: http://localhost:8080/results/' + video._id.toString());
    } else {
      console.log('No completed videos found');
    }
    
    process.exit(0);
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
