const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/techx')
  .then(async () => {
    console.log('Connected to MongoDB');
    
    // Check if User model exists and get users
    try {
      const User = require('./models/User');
      const users = await User.find({}).lean();
      console.log('Users found:', users.length);
      users.forEach((user, index) => {
        console.log(`User ${index + 1}:`, {
          id: user._id,
          email: user.email,
          name: user.name
        });
      });
      
      if (users.length > 0) {
        // Now test dashboard with first user
        const Video = require('./models/Video');
        const userId = users[0]._id;
        
        console.log('\n--- Testing Dashboard for User:', users[0].email, '---');
        
        // Get total videos count
        const totalVideos = await Video.countDocuments({ uploadedBy: userId });
        console.log('Total videos:', totalVideos);
        
        // Get completed videos count
        const completedVideos = await Video.countDocuments({ 
          uploadedBy: userId, 
          status: 'completed' 
        });
        console.log('Completed videos:', completedVideos);
        
        // Get recent videos with scores
        const recentVideos = await Video.find({ uploadedBy: userId })
          .sort({ createdAt: -1 })
          .limit(5)
          .select('title status createdAt analysisResult.analysis.scores')
          .lean();
        
        console.log('Recent videos:');
        recentVideos.forEach((video, index) => {
          console.log(`  ${index + 1}. ${video.title} - Status: ${video.status} - Score: ${video.analysisResult?.analysis?.scores?.overall || 'No score'}`);
        });
      }
      
    } catch (error) {
      console.log('User model not found, checking videos without user filter...');
      
      // Just get all videos to see what's there
      const Video = require('./models/Video');
      const videos = await Video.find({}).lean();
      console.log('All videos:', videos.length);
      
      // Group by uploadedBy to see which users have videos
      const userVideoCounts = {};
      videos.forEach(video => {
        const userId = video.uploadedBy?.toString();
        if (userId) {
          userVideoCounts[userId] = (userVideoCounts[userId] || 0) + 1;
        }
      });
      
      console.log('Videos by user ID:');
      Object.entries(userVideoCounts).forEach(([userId, count]) => {
        console.log(`  User ${userId}: ${count} videos`);
      });
      
      if (Object.keys(userVideoCounts).length > 0) {
        const firstUserId = Object.keys(userVideoCounts)[0];
        console.log(`\n--- Testing Dashboard for first user: ${firstUserId} ---`);
        
        const completedVideos = await Video.countDocuments({ 
          uploadedBy: firstUserId, 
          status: 'completed' 
        });
        console.log('Completed videos:', completedVideos);
        
        const recentVideos = await Video.find({ uploadedBy: firstUserId })
          .sort({ createdAt: -1 })
          .limit(3)
          .select('title status createdAt analysisResult.analysis.scores')
          .lean();
        
        console.log('Recent videos:');
        recentVideos.forEach((video, index) => {
          console.log(`  ${index + 1}. ${video.title} - Status: ${video.status} - Score: ${video.analysisResult?.analysis?.scores?.overall || 'No score'}`);
        });
      }
    }
    
    process.exit(0);
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
