const mongoose = require('mongoose');

const savedSchemeSchema = new mongoose.Schema({
  schemeId: { type: String, required: true },
  savedAt: { type: Date, default: Date.now },
  eligibilitySnapshot: {
    state: String,
    age: Number,
    gender: String,
    category: String,
    incomeSlab: String,
    occupation: String,
    disability: Boolean,
    minority: Boolean
  }
});

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  savedSchemes: [savedSchemeSchema]
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
