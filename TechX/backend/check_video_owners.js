const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/techx')
  .then(async () => {
    console.log('Connected to MongoDB');
    const Video = require('./models/Video');
    const User = require('./models/User');
    
    // Get all videos and populate user info
    const videos = await Video.find({})
      .populate('uploadedBy', 'email name')
      .lean();
    
    console.log('Total videos:', videos.length);
    
    // Group videos by user
    const videosByUser = {};
    videos.forEach(video => {
      const userEmail = video.uploadedBy?.email || 'Unknown User';
      const userId = video.uploadedBy?._id?.toString() || 'unknown';
      
      if (!videosByUser[userEmail]) {
        videosByUser[userEmail] = {
          userId: userId,
          email: userEmail,
          name: video.uploadedBy?.name || 'Unknown',
          videos: [],
          completedCount: 0,
          totalCount: 0
        };
      }
      
      videosByUser[userEmail].videos.push({
        id: video._id,
        title: video.title,
        status: video.status,
        score: video.analysisResult?.analysis?.scores?.overall || null
      });
      
      videosByUser[userEmail].totalCount++;
      if (video.status === 'completed') {
        videosByUser[userEmail].completedCount++;
      }
    });
    
    console.log('\n--- Videos by User ---');
    Object.values(videosByUser).forEach(user => {
      console.log(`\n${user.name} (${user.email}):`);
      console.log(`  Total videos: ${user.totalCount}`);
      console.log(`  Completed: ${user.completedCount}`);
      console.log('  Recent videos:');
      user.videos.slice(0, 3).forEach((video, index) => {
        console.log(`    ${index + 1}. ${video.title} - ${video.status} - Score: ${video.score || 'No score'}`);
      });
    });
    
    // Test dashboard for the user with most completed videos
    const userWithMostCompleted = Object.values(videosByUser)
      .filter(user => user.completedCount > 0)
      .sort((a, b) => b.completedCount - a.completedCount)[0];
    
    if (userWithMostCompleted) {
      console.log(`\n--- Testing Dashboard for ${userWithMostCompleted.name} ---`);
      
      // Simulate dashboard API call
      const userId = userWithMostCompleted.userId;
      
      const totalVideos = await Video.countDocuments({ uploadedBy: userId });
      const completedVideos = await Video.countDocuments({ 
        uploadedBy: userId, 
        status: 'completed' 
      });
      
      const completedVideosWithScores = await Video.find({ 
        uploadedBy: userId, 
        status: 'completed',
        'analysisResult.analysis.scores': { $exists: true }
      })
        .select('analysisResult.analysis.scores')
        .lean();
      
      let averageScore = 0;
      if (completedVideosWithScores.length > 0) {
        const totalScore = completedVideosWithScores.reduce((sum, video) => {
          return sum + (video.analysisResult.analysis.scores?.overall || 0);
        }, 0);
        averageScore = Math.round(totalScore / completedVideosWithScores.length);
      }
      
      console.log(`Dashboard results for ${userWithMostCompleted.name}:`);
      console.log(`  Total videos: ${totalVideos}`);
      console.log(`  Completed videos: ${completedVideos}`);
      console.log(`  Videos with scores: ${completedVideosWithScores.length}`);
      console.log(`  Average score: ${averageScore}`);
    }
    
    process.exit(0);
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
