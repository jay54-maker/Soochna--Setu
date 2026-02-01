const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  nameHi: String,
  nameTa: String,
  description: String,
  descriptionHi: String,
  descriptionTa: String,
  issuingAuthority: String,
  issuingAuthorityHi: String,
  issuingAuthorityTa: String,
  howToObtain: String,
  howToObtainHi: String,
  howToObtainTa: String,
  timeRequired: String
});

const applicationStepSchema = new mongoose.Schema({
  stepNumber: Number,
  instruction: String,
  instructionHi: String,
  instructionTa: String,
  hint: String,
  hintHi: String,
  hintTa: String
});

const eligibilityRuleSchema = new mongoose.Schema({
  field: { type: String, required: true },
  operator: { type: String, enum: ['eq', 'neq', 'in', 'nin', 'lte', 'gte', 'lt', 'gt'], required: true },
  value: mongoose.Schema.Types.Mixed,
  description: String,
  descriptionHi: String,
  descriptionTa: String
});

const schemeSchema = new mongoose.Schema({
  schemeId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  nameHi: String,
  nameTa: String,
  category: { type: String, required: true },
  department: String,
  departmentHi: String,
  departmentTa: String,
  schemeLevel: { type: String, enum: ['Central', 'State'], required: true },
  applicableStates: [String],
  description: String,
  descriptionHi: String,
  descriptionTa: String,
  benefits: String,
  benefitsHi: String,
  benefitsTa: String,
  eligibilityRules: [eligibilityRuleSchema],
  requiredDocuments: [documentSchema],
  applicationSteps: [applicationStepSchema],
  officialPortalLink: String,
  iconType: { type: String, default: 'default' },
  isActive: { type: Boolean, default: true },
  benefitScore: { type: Number, default: 0 },
  monetaryBenefit: { type: Number, default: 0 },
  incomeThreshold: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Scheme', schemeSchema);
