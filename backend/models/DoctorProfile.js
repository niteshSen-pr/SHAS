const mongoose = require('mongoose');

const doctorProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  specialization: {
    type: String,
    required: [true, 'Please add a specialization (e.g., Cardiologist, Dermatologist)']
  },
  experience: {
    type: Number,
    required: [true, 'Please add experience in years']
  },
  availability: {
    type: [String], // E.g., ["Monday 10AM-12PM", "Wednesday 2PM-5PM"]
    default: []
  },
  about: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('DoctorProfile', doctorProfileSchema);
