const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema({
  cat: {
    type: String,
    required: [true, 'Category is required'],
    trim: true,
    default: 'General'
  },
  date: {
    type: String,
    trim: true
  },
  time: {
    type: String,
    trim: true
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true
  },
  desc: {
    type: String,
    required: [true, 'Description is required'],
    trim: true
  },
  link: {
    type: String,
    trim: true,
    default: ''
  },
  linkText: {
    type: String,
    trim: true,
    default: 'Read More'
  },
  pinned: {
    type: Boolean,
    default: false
  },
  priority: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Announcement', announcementSchema);
