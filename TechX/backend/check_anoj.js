const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/techx')
  .then(async () => {
    console.log('Connected to MongoDB');
    const User = require('./models/User');
    const Video = require('./models/Video');
    
    // Check if anoj@gmail.com exists
    const anojUser = await User.findOne({ email: 'anoj@gmail.com' }).lean();
    
    if (anojUser) {
      console.log('Found anoj@gmail.com:', {
        id: anojUser._id,
        email: anojUser.email,
        name: anojUser.name
      });
      
      // Check videos for anoj
      const anojVideos = await Video.find({ uploadedBy: anojUser._id })
        .select('title status createdAt')
        .lean();
      
      console.log(`Videos for anoj@gmail.com: ${anojVideos.length}`);
      anojVideos.forEach((video, index) => {
        console.log(`  ${index + 1}. ${video.title} - ${video.status}`);
      });
      
    } else {
      console.log('User anoj@gmail.com not found in database');
      
      // Show all users to see what's available
      const allUsers = await User.find({}).lean();
      console.log('\nAll users in database:');
      allUsers.forEach((user, index) => {
        console.log(`  ${index + 1}. ${user.email} (${user.name})`);
      });
    }
    
    process.exit(0);
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
