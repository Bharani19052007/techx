const express = require('express');
const router = express.Router();
const Video = require('../models/Video');
const { protect } = require('../middleware/auth');

// @desc    Get dashboard stats for a user
// @route   GET /api/dashboard/stats
// @access  Private
router.get('/stats', protect, async (req, res) => {
  try {
    const userId = req.user.id;
    console.log('Dashboard request for user:', userId);
    
    // Get total videos count
    const totalVideos = await Video.countDocuments({ uploadedBy: userId });
    console.log('Total videos for user:', totalVideos);
    
    // Get completed videos count
    const completedVideos = await Video.countDocuments({ 
      uploadedBy: userId, 
      status: 'completed' 
    });
    console.log('Completed videos for user:', completedVideos);
    
    // Get processing videos count
    const processingVideos = await Video.countDocuments({ 
      uploadedBy: userId, 
      status: 'processing' 
    });
    console.log('Processing videos for user:', processingVideos);
    
    // Get recent videos (last 5) with full analysis details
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
          'analysisResult.analysis.scores': 1,
          'analysisResult.analysis.metrics': 1,
          'analysisResult.analysis.warnings': 1,
          'analysisResult.analysis.confusion_points': 1
        }
      }
    ]);
    
    // Calculate average score from completed videos using aggregation to avoid path collision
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
    
    let averageScore = 0;
    if (completedVideosWithScores.length > 0) {
      const totalScore = completedVideosWithScores.reduce((sum, video) => {
        return sum + (video.analysisResult.analysis.scores?.overall || 0);
      }, 0);
      averageScore = Math.round(totalScore / completedVideosWithScores.length);
    }
    
    // Calculate performance metrics
    let clarityScore = 0;
    let engagementScore = 0;
    let paceScore = 0;
    
    if (completedVideosWithScores.length > 0) {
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
    
    res.json({
      totalAnalyses: totalVideos,
      completedAnalyses: completedVideos,
      processingAnalyses: processingVideos,
      averageScore: averageScore,
      performanceMetrics: {
        clarity: clarityScore,
        engagement: engagementScore,
        pace: paceScore
      },
      recentActivity: recentVideos.map(video => ({
        id: video._id,
        title: video.title,
        date: video.createdAt.toISOString().split('T')[0],
        status: video.status,
        score: video.analysisResult?.analysis?.scores?.overall || null,
        clarity: video.analysisResult?.analysis?.scores?.clarity || null,
        engagement: video.analysisResult?.analysis?.scores?.engagement || null,
        pace: video.analysisResult?.analysis?.scores?.pace || null,
        warnings: video.analysisResult?.analysis?.warnings || [],
        confusionPoints: video.analysisResult?.analysis?.confusion_points || [],
        metrics: video.analysisResult?.analysis?.metrics || {}
      }))
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Debug endpoint to see all videos and user associations
// @route   GET /api/dashboard/debug
// @access  Private (for debugging)
router.get('/debug', protect, async (req, res) => {
  try {
    const userId = req.user.id;
    console.log('Debug request for user:', userId);
    
    // Get all videos in the system
    const allVideos = await Video.find({}).populate('uploadedBy', 'email').select('title status uploadedBy analysisResult.analysis.scores createdAt');
    
    // Get current user's videos
    const userVideos = await Video.find({ uploadedBy: userId }).populate('uploadedBy', 'email').select('title status uploadedBy analysisResult.analysis.scores createdAt');
    
    res.json({
      currentUser: userId,
      totalVideosInSystem: allVideos.length,
      currentUserVideos: userVideos.length,
      allVideos: allVideos.map(v => ({
        id: v._id,
        title: v.title,
        status: v.status,
        uploadedBy: v.uploadedBy?.email,
        scores: v.analysisResult?.analysis?.scores,
        createdAt: v.createdAt
      })),
      userVideos: userVideos.map(v => ({
        id: v._id,
        title: v.title,
        status: v.status,
        uploadedBy: v.uploadedBy?.email,
        scores: v.analysisResult?.analysis?.scores,
        createdAt: v.createdAt
      }))
    });
  } catch (error) {
    console.error('Debug error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Create test user with sample data
// @route   POST /api/dashboard/create-test-user
// @access  Public (for testing)
router.post('/create-test-user', async (req, res) => {
  try {
    const User = require('../models/User');
    const Video = require('../models/Video');
    const bcrypt = require('bcryptjs');
    
    // Create or get test user
    let testUser = await User.findOne({ email: 'testuser@techx.com' });
    if (!testUser) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('password123', salt);
      
      testUser = new User({
        email: 'testuser@techx.com',
        password: hashedPassword,
        name: 'Test User'
      });
      await testUser.save();
    }
    
    // Create sample video with analysis
    const sampleVideo = new Video({
      title: 'Sample Teaching Video',
      filename: 'sample.mp4',
      originalName: 'sample.mp4',
      size: 1000000,
      uploadedBy: testUser._id,
      status: 'completed',
      analysisResult: {
        transcript: 'This is a sample transcript of the teaching content.',
        analysis: {
          metrics: {
            pace: 'normal',
            wordCount: 50,
            sentenceCount: 5,
            avgWordsPerSentence: 10,
            speakingRate: 50
          },
          confusion_points: [],
          warnings: [],
          scores: {
            clarity: 85,
            engagement: 75,
            pace: 80,
            overall: 80
          }
        }
      }
    });
    
    await sampleVideo.save();
    
    res.json({
      message: 'Test user created successfully',
      user: {
        email: testUser.email,
        password: 'password123'
      },
      video: {
        title: sampleVideo.title,
        status: sampleVideo.status,
        score: sampleVideo.analysisResult.analysis.scores.overall
      }
    });
  } catch (error) {
    console.error('Error creating test user:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
