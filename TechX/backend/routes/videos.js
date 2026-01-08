const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Video = require('../models/Video');
const { protect } = require('../middleware/auth');
// Remove VideoProcessor import from here - will import lazily

// Configure multer for video uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = path.join(__dirname, '../uploads/videos');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 100 * 1024 * 1024, // 100MB limit
  },
  fileFilter: function (req, file, cb) {
    // Accept video files only
    if (file.mimetype.startsWith('video/')) {
      cb(null, true);
    } else {
      cb(new Error('Only video files are allowed!'), false);
    }
  }
});

// @desc    Upload a video
// @route   POST /api/videos/upload
// @access  Private
router.post('/upload', protect, upload.single('video'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No video file uploaded' });
    }

    const { title } = req.body;
    if (!title) {
      return res.status(400).json({ message: 'Video title is required' });
    }

    // Create video record in database
    const video = new Video({
      title: title,
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      uploadedBy: req.user.id,
      status: 'uploading'
    });

    await video.save();

    // Start video processing asynchronously
    const VideoProcessor = require('../services/videoProcessor');
    const processor = new VideoProcessor();
    processor.processVideo(video._id).catch(error => {
      console.error('Video processing failed:', error);
    });

    res.status(201).json({
      message: 'Video uploaded successfully',
      video: {
        id: video._id,
        title: video.title,
        filename: video.filename,
        size: video.size,
        status: video.status,
        createdAt: video.createdAt
      }
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Get all videos for a user
// @route   GET /api/videos
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const videos = await Video.find({ uploadedBy: req.user.id })
      .sort({ createdAt: -1 })
      .select('title filename originalName size status createdAt analysisResult');

    res.json(videos);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Get single video
// @route   GET /api/videos/:id
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const video = await Video.findOne({ 
      _id: req.params.id, 
      uploadedBy: req.user.id 
    }).select('title filename originalName size status createdAt analysisResult');

    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }

    res.json(video);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Delete a video
// @route   DELETE /api/videos/:id
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const video = await Video.findOne({ 
      _id: req.params.id, 
      uploadedBy: req.user.id 
    });

    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }

    // Delete file from filesystem
    const filePath = path.join(__dirname, '../uploads/videos', video.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Delete from database
    await video.deleteOne();

    res.json({ message: 'Video deleted successfully' });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Update video status (for processing)
// @route   PUT /api/videos/:id/status
// @access  Private
router.put('/:id/status', protect, async (req, res) => {
  try {
    const { status, analysisResult } = req.body;
    
    const video = await Video.findOne({ 
      _id: req.params.id, 
      uploadedBy: req.user.id 
    });

    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }

    video.status = status;
    if (analysisResult) {
      video.analysisResult = analysisResult;
    }

    await video.save();

    res.json({
      message: 'Video status updated',
      video: {
        id: video._id,
        status: video.status,
        analysisResult: video.analysisResult
      }
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Process a video (convert to text and analyze)
// @route   POST /api/videos/:id/process
// @access  Private
router.post('/:id/process', protect, async (req, res) => {
  try {
    const video = await Video.findOne({ 
      _id: req.params.id, 
      uploadedBy: req.user.id 
    });

    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }

    if (video.status === 'processing') {
      return res.status(400).json({ message: 'Video is already being processed' });
    }

    // Start video processing
    const VideoProcessor = require('../services/videoProcessor');
    const processor = new VideoProcessor();
    processor.processVideo(video._id)
      .then(result => {
        console.log(`Video processing completed for ${video._id}`);
      })
      .catch(error => {
        console.error(`Video processing failed for ${video._id}:`, error);
      });

    res.json({ 
      message: 'Video processing started',
      videoId: video._id 
    });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
