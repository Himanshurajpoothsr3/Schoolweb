const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  url: {
    type: String,
    required: [true, 'Image URL is required']
  },
  cloudinary_id: {
    type: String,
    required: [true, 'Cloudinary public ID is required']
  },
  caption: {
    type: String,
    required: [true, 'Caption is required'],
    trim: true,
    default: 'Image'
  },
  sub: {
    type: String,
    trim: true,
    default: ''
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Gallery', gallerySchema);
