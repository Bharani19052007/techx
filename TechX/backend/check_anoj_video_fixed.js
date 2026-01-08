const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/techx')
  .then(async () => {
    console.log('Connected to MongoDB');
    const User = require('./models/User');
    const Video = require('./models/Video');
    
    // Get anoj user
    const anojUser = await User.findOne({ email: 'anoj@gmail.com' }).lean();
    
    if (anojUser) {
      // Get detailed info about anoj's videos
      const anojVideos = await Video.find({ uploadedBy: anojUser._id })
        .lean();
      
      console.log(`Detailed videos for anoj@gmail.com: ${anojVideos.length}`);
      anojVideos.forEach((video, index) => {
        console.log(`\nVideo ${index + 1}:`);
        console.log(`  Title: ${video.title}`);
        console.log(`  Status: ${video.status}`);
        console.log(`  Has analysisResult: ${!!video.analysisResult}`);
        
        if (video.analysisResult) {
          console.log(`  AnalysisResult keys: ${Object.keys(video.analysisResult)}`);
          
          if (video.analysisResult.analysis) {
            console.log(`  Analysis keys: ${Object.keys(video.analysisResult.analysis)}`);
            
            if (video.analysisResult.analysis.scores) {
              console.log(`  Scores:`, video.analysisResult.analysis.scores);
            } else {
              console.log(`  No scores found in analysis`);
            }
          } else {
            console.log(`  No analysis found in analysisResult`);
          }
        }
      });
      
      // Test the exact dashboard query for anoj (using aggregation to avoid path collision)
      console.log('\n--- Testing Dashboard Query for anoj ---');
      
      const completedVideosWithScores = await Video.aggregate([
        {
          $match: { 
            uploadedBy: anojUser._id, 
            status: 'completed',
            'analysisResult.analysis.scores': { $exists: true }
          }
        },
        {
          $project: {
            'analysisResult.analysis.scores': 1
          }
        }
      ]);
      
      console.log(`Completed videos with scores: ${completedVideosWithScores.length}`);
      
      if (completedVideosWithScores.length > 0) {
        const totalScore = completedVideosWithScores.reduce((sum, video) => {
          return sum + (video.analysisResult.analysis.scores?.overall || 0);
        }, 0);
        const averageScore = Math.round(totalScore / completedVideosWithScores.length);
        console.log(`Average score: ${averageScore}`);
      }
      
      // Test total counts
      const totalVideos = await Video.countDocuments({ uploadedBy: anojUser._id });
      const completedVideos = await Video.countDocuments({ 
        uploadedBy: anojUser._id, 
        status: 'completed' 
      });
      
      console.log(`\nSummary for anoj:`);
      console.log(`  Total videos: ${totalVideos}`);
      console.log(`  Completed videos: ${completedVideos}`);
      console.log(`  With scores: ${completedVideosWithScores.length}`);
    }
    
    process.exit(0);
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
