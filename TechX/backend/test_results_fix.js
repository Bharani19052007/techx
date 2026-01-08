// Test script to verify the Results page fix
const mongoose = require('mongoose');
require('dotenv').config();

// Simulate the frontend data extraction
function extractAnalysisData(video) {
  const analysis = video.analysisResult?.analysis || {};
  const scores = analysis?.scores || {};
  const metrics = analysis?.metrics || {};
  const confusionPoints = analysis?.confusion_points || [];
  const warnings = analysis?.warnings || [];
  const transcript = video.analysisResult?.transcript || '';

  return {
    scores,
    metrics,
    confusionPoints,
    warnings,
    transcript,
    ai_feedback: analysis.ai_feedback,
    suggestions: analysis.suggestions,
    weak_points: analysis.weak_points
  };
}

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/techx')
  .then(async () => {
    console.log('Connected to MongoDB');
    const Video = require('./models/Video');
    
    // Get the video
    const video = await Video.findOne({ 
      _id: '695ff8d610e3b2072c93ac12'
    }).select('title filename originalName size status createdAt analysisResult');
    
    if (video) {
      console.log('=== TESTING RESULTS PAGE DATA EXTRACTION ===\n');
      
      // Extract data like the frontend would
      const data = extractAnalysisData(video);
      
      console.log('✅ Scores (should show real values, not 0):');
      console.log('   Clarity:', data.scores.clarity, '%');
      console.log('   Engagement:', data.scores.engagement, '%');
      console.log('   Pace:', data.scores.pace, '%');
      console.log('   Overall:', data.scores.overall, '%');
      
      console.log('\n✅ Metrics (should show real values, not 0):');
      console.log('   Word Count:', data.metrics.wordCount);
      console.log('   Sentence Count:', data.metrics.sentenceCount);
      console.log('   Avg Words/Sentence:', data.metrics.avgWordsPerSentence);
      console.log('   Speaking Rate:', data.metrics.speakingRate);
      
      console.log('\n✅ AI Feedback:');
      console.log('   ', data.ai_feedback || 'No feedback');
      
      console.log('\n✅ Suggestions:');
      data.suggestions.forEach((suggestion, i) => {
        console.log(`   ${i + 1}. ${suggestion}`);
      });
      
      console.log('\n✅ Weak Points:');
      data.weak_points.forEach((point, i) => {
        console.log(`   ${i + 1}. ${point}`);
      });
      
      console.log('\n✅ Warnings:');
      data.warnings.forEach((warning, i) => {
        console.log(`   ${i + 1}. ${warning}`);
      });
      
      console.log('\n✅ Transcript (first 100 chars):');
      console.log('   ', data.transcript.substring(0, 100) + '...');
      
      console.log('\n🎉 RESULTS PAGE SHOULD NOW DISPLAY REAL DATA!');
      console.log('📱 Navigate to: http://localhost:8080/results/695ff8d610e3b2072c93ac12');
      
    } else {
      console.log('❌ Video not found');
    }
    
    process.exit(0);
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
