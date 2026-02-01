const express = require('express');
const router = express.Router();

// Mock DigiLocker Login
router.post('/login', (req, res) => {
  const { mobileNumber, otp } = req.body;
  
  if (otp === '123456') {
    res.json({ 
      success: true, 
      message: 'Logged in to DigiLocker Sandbox',
      token: 'mock-digilocker-token-123'
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid OTP' });
  }
});

// Mock DigiLocker Documents
router.get('/documents', (req, res) => {
  const documents = [
    {
      type: 'Income Certificate',
      issuer: 'Revenue Department',
      issueDate: '2023-10-15',
      status: 'Verified',
      uri: 'in.gov.digilocker.rev-inc-123'
    },
    {
      type: 'Caste Certificate',
      issuer: 'Tehsil Office',
      issueDate: '2022-05-20',
      status: 'Verified',
      uri: 'in.gov.digilocker.rev-cas-456'
    },
    {
      type: 'Domicile Certificate',
      issuer: 'District Magistrate',
      issueDate: '2021-08-10',
      status: 'Verified',
      uri: 'in.gov.digilocker.rev-dom-789'
    }
  ];
  
  res.json({ success: true, documents });
});

module.exports = router;
