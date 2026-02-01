const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const blockchainService = require('../services/blockchainService');

// In-memory storage for mock certificates (for sandbox purposes)
const certificates = new Map();

// Generate Eligibility Certificate with Blockchain Anchoring
router.post('/generate', async (req, res) => {
  try {
    const { schemeName, userProfile, verifiedDocuments } = req.body;

    const refId = crypto.randomBytes(8).toString('hex').toUpperCase();
    const timestamp = new Date().toISOString();

    const certificateData = {
      refId,
      schemeName,
      userEligibilitySnapshot: userProfile,
      verifiedDocuments,
      verificationSource: 'DigiLocker Sandbox',
      timestamp,
      status: 'Valid',
      label: 'Sandbox Prototype'
    };

    // Anchor certificate to blockchain
    console.log(`📝 Generating certificate ${refId} for scheme: ${schemeName}`);
    const blockchainData = await blockchainService.anchorCertificate(refId, certificateData);

    // Add blockchain info to certificate
    certificateData.blockchain = blockchainData;

    // Store certificate
    certificates.set(refId, certificateData);

    console.log(`✅ Certificate ${refId} generated and anchored`);

    res.json({
      success: true,
      message: 'Certificate generated and anchored to blockchain',
      certificate: certificateData
    });
  } catch (error) {
    console.error('❌ Certificate generation failed:', error);
    res.status(500).json({
      success: false,
      message: 'Certificate generation failed',
      error: error.message
    });
  }
});


// Verify Certificate (Public endpoint for QR verification)
router.get('/verify/:refId', async (req, res) => {
  try {
    const { refId } = req.params;
    const certificate = certificates.get(refId);

    if (!certificate) {
      return res.status(404).json({
        success: false,
        message: 'Certificate not found'
      });
    }

    // Verify on blockchain
    console.log(`🔍 Verifying certificate ${refId} on blockchain...`);
    const verification = await blockchainService.verifyCertificate(refId, certificate);

    // Return public-safe certificate data (no sensitive info)
    res.json({
      success: true,
      certificate: {
        refId: certificate.refId,
        schemeName: certificate.schemeName,
        timestamp: certificate.timestamp,
        status: certificate.status,
        verificationSource: certificate.verificationSource,
        blockchain: certificate.blockchain,
        verification: verification,
        label: certificate.label
      }
    });
  } catch (error) {
    console.error('❌ Certificate verification failed:', error);
    res.status(500).json({
      success: false,
      message: 'Verification failed',
      error: error.message
    });
  }
});

module.exports = router;
