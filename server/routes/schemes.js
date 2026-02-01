const express = require('express');
const Scheme = require('../models/Scheme');
const { checkEligibility } = require('../utils/eligibilityEngine');

const router = express.Router();

// Get all schemes
router.get('/', async (req, res) => {
  try {
    const { search } = req.query;
    let query = { isActive: true };
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { nameHi: { $regex: search, $options: 'i' } },
        { nameTa: { $regex: search, $options: 'i' } }
      ];
    }
    
    const schemes = await Scheme.find(query);
    res.json(schemes);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get scheme by ID
router.get('/:schemeId', async (req, res) => {
  try {
    const scheme = await Scheme.findOne({ schemeId: req.params.schemeId });
    if (!scheme) {
      return res.status(404).json({ message: 'Scheme not found' });
    }
    res.json(scheme);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Check eligibility for all schemes
router.post('/check-eligibility', async (req, res) => {
  try {
    const userProfile = req.body;
    const schemes = await Scheme.find({ isActive: true });
    
    const results = schemes.map(scheme => {
      const eligibilityResult = checkEligibility(scheme, userProfile);
      return {
        scheme: scheme.toObject(),
        ...eligibilityResult
      };
    });

    const eligible = results.filter(r => r.eligible);
    const notEligible = results.filter(r => !r.eligible);

    res.json({ eligible, notEligible });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Check eligibility for a single scheme
router.post('/:schemeId/check-eligibility', async (req, res) => {
  try {
    const userProfile = req.body;
    const scheme = await Scheme.findOne({ schemeId: req.params.schemeId, isActive: true });
    
    if (!scheme) {
      return res.status(404).json({ message: 'Scheme not found' });
    }
    
    const eligibilityResult = checkEligibility(scheme, userProfile);
    res.json({
      scheme: scheme.toObject(),
      ...eligibilityResult
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
