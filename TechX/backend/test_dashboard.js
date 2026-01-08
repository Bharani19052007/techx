const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/techx')
  .then(async () => {
    console.log('Connected to MongoDB');
    const Video = require('./models/Video');
    const User = require('./models/User');
    
    // Find the user with the most videos
    const users = await User.find({});
    let userWithMostVideos = null;
    let maxVideoCount = 0;
    
    for (const user of users) {
      const videoCount = await Video.countDocuments({ uploadedBy: user._id });
      console.log(`User ${user.email}: ${videoCount} videos`);
      if (videoCount > maxVideoCount) {
        maxVideoCount = videoCount;
        userWithMostVideos = user;
      }
    }
    
    if (!userWithMostVideos) {
      console.log('No users found with videos');
      process.exit(0);
    }
    
    console.log(`\nTesting with user: ${userWithMostVideos.email} (${maxVideoCount} videos)`);
    const userId = userWithMostVideos._id;
    
    // Simulate the dashboard logic
    const totalVideos = await Video.countDocuments({ uploadedBy: userId });
    console.log('Total videos:', totalVideos);
    
    const completedVideos = await Video.countDocuments({ 
      uploadedBy: userId, 
      status: 'completed' 
    });
    console.log('Completed videos:', completedVideos);
    
    const processingVideos = await Video.countDocuments({ 
      uploadedBy: userId, 
      status: 'processing' 
    });
    console.log('Processing videos:', processingVideos);
    
    // Get recent videos (last 5)
    const recentVideos = await Video.find({ uploadedBy: userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('title filename originalName size status createdAt analysisResult.analysis.scores')
      .lean();
    
    console.log('\nRecent videos:', recentVideos.length);
    recentVideos.forEach((video, index) => {
      console.log(`Recent ${index + 1}:`, {
        title: video.title,
        status: video.status,
        score: video.analysisResult?.analysis?.scores?.overall || null
      });
    });
    
    // Calculate average score from completed videos
    const completedVideosWithScores = await Video.find({ 
      uploadedBy: userId, 
      status: 'completed',
      'analysisResult.analysis.scores': { $exists: true }
    })
      .select('analysisResult.analysis.scores')
      .lean();
    
    console.log('\nCompleted videos with scores:', completedVideosWithScores.length);
    
    let averageScore = 0;
    if (completedVideosWithScores.length > 0) {
      const totalScore = completedVideosWithScores.reduce((sum, video) => {
        return sum + (video.analysisResult.analysis.scores?.overall || 0);
      }, 0);
      averageScore = Math.round(totalScore / completedVideosWithScores.length);
    }
    
    console.log('Average score:', averageScore);
    
    process.exit(0);
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
