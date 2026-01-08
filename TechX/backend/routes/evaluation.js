const express = require('express');
const router = express.Router();
const { spawn } = require('child_process');
const path = require('path');

// POST /api/evaluation/evaluate - Public endpoint for testing
router.post('/evaluate', async (req, res) => {
  try {
    const { transcript } = req.body;
    
    if (!transcript) {
      return res.status(400).json({ error: 'Transcript is required' });
    }

    // Call Python evaluation service
    const pythonProcess = spawn('python', [
      path.join(__dirname, '../evaluation_service.py'),
      transcript
    ]);

    let result = '';
    let error = '';

    pythonProcess.stdout.on('data', (data) => {
      result += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
      error += data.toString();
    });

    pythonProcess.on('close', (code) => {
      if (code !== 0) {
        console.error('Python evaluation error:', error);
        return res.status(500).json({ 
          error: 'Evaluation service failed',
          details: error 
        });
      }

      try {
        const evaluationResult = JSON.parse(result);
        res.json(evaluationResult);
      } catch (parseError) {
        console.error('JSON parse error:', parseError);
        res.status(500).json({ 
          error: 'Failed to parse evaluation result',
          details: parseError.message 
        });
      }
    });

  } catch (error) {
    console.error('Evaluation route error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      details: error.message 
    });
  }
});

module.exports = router;
