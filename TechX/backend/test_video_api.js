const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/techx')
  .then(async () => {
    console.log('Connected to MongoDB');
    const Video = require('./models/Video');
    
    // Get the video like the API would
    const video = await Video.findOne({ 
      _id: '695ff8d610e3b2072c93ac12'
    }).select('title filename originalName size status createdAt analysisResult');
    
    if (video) {
      console.log('Video data structure:');
      console.log('Title:', video.title);
      console.log('Status:', video.status);
      console.log('Analysis result keys:', Object.keys(video.analysisResult || {}));
      
      if (video.analysisResult) {
        console.log('Analysis keys:', Object.keys(video.analysisResult));
        if (video.analysisResult.analysis) {
          console.log('Nested analysis keys:', Object.keys(video.analysisResult.analysis));
          console.log('Scores:', video.analysisResult.analysis.scores);
          console.log('Metrics:', video.analysisResult.analysis.metrics);
        }
        console.log('Transcript length:', video.analysisResult.transcript?.length || 0);
      }
      
      console.log('\nFull video object:');
      console.log(JSON.stringify(video.toObject(), null, 2));
    } else {
      console.log('Video not found');
    }
    
    process.exit(0);
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
