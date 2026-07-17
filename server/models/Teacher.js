const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Teacher name is required'],
    trim: true
  },
  designation: {
    type: String,
    required: [true, 'Designation is required'],
    trim: true,
    default: 'Trained Graduate Teacher (TGT)'
  },
  subject: {
    type: String,
    required: [true, 'Subject is required'],
    trim: true
  },
  experience: {
    type: String,
    trim: true,
    default: '5+ Years'
  },
  qualification: {
    type: String,
    trim: true,
    default: 'B.Ed, Master\'s Degree'
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  photoUrl: {
    type: String,
    trim: true,
    default: ''
  },
  photoCloudinaryId: {
    type: String,
    trim: true,
    default: ''
  },
  displayOrder: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Teacher', teacherSchema);
