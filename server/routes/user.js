const express = require('express');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Get saved schemes
router.get('/saved-schemes', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user.savedSchemes);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Save a scheme
router.post('/save-scheme', auth, async (req, res) => {
  try {
    const { schemeId, eligibilitySnapshot } = req.body;
    
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const alreadySaved = user.savedSchemes.some(s => s.schemeId === schemeId);
    if (alreadySaved) {
      return res.status(400).json({ message: 'Scheme already saved' });
    }

    user.savedSchemes.push({
      schemeId,
      savedAt: new Date(),
      eligibilitySnapshot
    });

    await user.save();
    res.json({ message: 'Scheme saved successfully', savedSchemes: user.savedSchemes });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Remove saved scheme
router.delete('/saved-schemes/:schemeId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.savedSchemes = user.savedSchemes.filter(s => s.schemeId !== req.params.schemeId);
    await user.save();
    
    res.json({ message: 'Scheme removed', savedSchemes: user.savedSchemes });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
