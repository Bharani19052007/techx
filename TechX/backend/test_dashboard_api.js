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
      const userId = anojUser._id;
      
      // Simulate the exact dashboard route logic
      console.log('--- Testing Dashboard Route Logic ---');
      
      // Get total videos count
      const totalVideos = await Video.countDocuments({ uploadedBy: userId });
      console.log('Total videos:', totalVideos);
      
      // Get completed videos count
      const completedVideos = await Video.countDocuments({ 
        uploadedBy: userId, 
        status: 'completed' 
      });
      console.log('Completed videos:', completedVideos);
      
      // Get processing videos count
      const processingVideos = await Video.countDocuments({ 
        uploadedBy: userId, 
        status: 'processing' 
      });
      console.log('Processing videos:', processingVideos);
      
      // Get recent videos (last 5) using aggregation
      const recentVideos = await Video.aggregate([
        {
          $match: { uploadedBy: userId }
        },
        {
          $sort: { createdAt: -1 }
        },
        {
          $limit: 5
        },
        {
          $project: {
            title: 1,
            filename: 1,
            originalName: 1,
            size: 1,
            status: 1,
            createdAt: 1,
            'analysisResult.analysis.scores': 1
          }
        }
      ]);
      
      console.log('Recent videos:', recentVideos.length);
      recentVideos.forEach((video, index) => {
        console.log(`  ${index + 1}. ${video.title} - ${video.status} - Score: ${video.analysisResult?.analysis?.scores?.overall || 'No score'}`);
      });
      
      // Calculate average score from completed videos using aggregation
      const completedVideosWithScores = await Video.aggregate([
        {
          $match: { 
            uploadedBy: userId, 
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
      
      console.log('Completed videos with scores:', completedVideosWithScores.length);
      
      let averageScore = 0;
      let clarityScore = 0;
      let engagementScore = 0;
      let paceScore = 0;
      
      if (completedVideosWithScores.length > 0) {
        const totalScore = completedVideosWithScores.reduce((sum, video) => {
          return sum + (video.analysisResult.analysis.scores?.overall || 0);
        }, 0);
        averageScore = Math.round(totalScore / completedVideosWithScores.length);
        
        const totalClarity = completedVideosWithScores.reduce((sum, video) => {
          return sum + (video.analysisResult.analysis.scores?.clarity || 0);
        }, 0);
        const totalEngagement = completedVideosWithScores.reduce((sum, video) => {
          return sum + (video.analysisResult.analysis.scores?.engagement || 0);
        }, 0);
        const totalPace = completedVideosWithScores.reduce((sum, video) => {
          return sum + (video.analysisResult.analysis.scores?.pace || 0);
        }, 0);
        
        clarityScore = Math.round(totalClarity / completedVideosWithScores.length);
        engagementScore = Math.round(totalEngagement / completedVideosWithScores.length);
        paceScore = Math.round(totalPace / completedVideosWithScores.length);
      }
      
      console.log('\n--- Final Dashboard Results ---');
      console.log(`Total Analyses: ${totalVideos}`);
      console.log(`Completed Analyses: ${completedVideos}`);
      console.log(`Processing Analyses: ${processingVideos}`);
      console.log(`Average Score: ${averageScore || 'N/A'}`);
      console.log(`Performance Metrics:`);
      console.log(`  Clarity: ${clarityScore || 0}`);
      console.log(`  Engagement: ${engagementScore || 0}`);
      console.log(`  Pace: ${paceScore || 0}`);
      
      // Format the response as the API would
      const dashboardResponse = {
        stats: {
          totalAnalyses: totalVideos,
          completedAnalyses: completedVideos,
          processingAnalyses: processingVideos,
          averageScore: averageScore,
          performanceMetrics: {
            clarity: clarityScore,
            engagement: engagementScore,
            pace: paceScore
          }
        },
        recentAnalyses: recentVideos.map(video => ({
          id: video._id,
          title: video.title,
          date: video.createdAt.toISOString().split('T')[0],
          status: video.status,
          score: video.analysisResult?.analysis?.scores?.overall || null
        }))
      };
      
      console.log('\n--- API Response ---');
      console.log(JSON.stringify(dashboardResponse, null, 2));
    }
    
    process.exit(0);
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
