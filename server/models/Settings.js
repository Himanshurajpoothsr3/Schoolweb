const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  schoolName: {
    type: String,
    required: [true, 'School name is required'],
    trim: true,
    default: 'Pinecrest Academy'
  },
  shortName: {
    type: String,
    required: [true, 'Short name is required'],
    trim: true,
    default: 'Pinecrest'
  },
  logoUrl: {
    type: String,
    trim: true,
    default: ''
  },
  logoCloudinaryId: {
    type: String,
    trim: true,
    default: ''
  },
  faviconUrl: {
    type: String,
    trim: true,
    default: ''
  },
  address: {
    type: String,
    required: [true, 'School address is required'],
    trim: true,
    default: '128 Scholars Way, Academic Hills, Cityville 40001'
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    default: '+91 98765 43210'
  },
  email: {
    type: String,
    required: [true, 'Office email is required'],
    trim: true,
    default: 'info@pinecrestacademy.edu'
  },
  emergencyNumber: {
    type: String,
    trim: true,
    default: '+91 98765 43211'
  },
  mapsUrl: {
    type: String,
    trim: true,
    default: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.562013898124!2d77.22728987631522!3d28.613939075674393!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5m2!1sen!2sin'
  },
  workingHours: {
    type: String,
    trim: true,
    default: 'Mon - Fri: 8:00 AM - 2:00 PM, Sat: 8:00 AM - 12:30 PM'
  },
  principalName: {
    type: String,
    trim: true,
    default: 'Dr. Evelyn Sterling'
  },
  principalMessage: {
    type: String,
    trim: true,
    default: 'Welcome to Pinecrest Academy. Our mission is to foster academic excellence, character building, and creative self-expression. We prepare students to succeed in a dynamic world and lead with purpose.'
  },
  principalPhotoUrl: {
    type: String,
    trim: true,
    default: ''
  },
  principalPhotoCloudinaryId: {
    type: String,
    trim: true,
    default: ''
  },
  aboutUs: {
    type: String,
    trim: true,
    default: 'Pinecrest Academy is a premier co-educational institution. We deliver a world-class CBSE/ICSE aligned curriculum focused on holistic development, critical thinking, and innovation. Our global facilities support academics, athletics, and cultural endeavors.'
  },
  history: {
    type: String,
    trim: true,
    default: 'Established in 2012, Pinecrest Academy started with 120 students and has grown into a prestigious institution. Over the last decade, we have consistently achieved a 100% pass rate in board exams and excelled in national sports activities.'
  },
  vision: {
    type: String,
    trim: true,
    default: 'To be a globally recognized center of learning, nurturing innovators, empathetic leaders, and lifelong scholars.'
  },
  mission: {
    type: String,
    trim: true,
    default: 'To provide a stimulating learning environment, foster character development, support digital literacy, and promote civic responsibility.'
  },
  facebookUrl: {
    type: String,
    trim: true,
    default: 'https://facebook.com/pinecrest'
  },
  twitterUrl: {
    type: String,
    trim: true,
    default: 'https://twitter.com/pinecrest'
  },
  instagramUrl: {
    type: String,
    trim: true,
    default: 'https://instagram.com/pinecrest'
  },
  youtubeUrl: {
    type: String,
    trim: true,
    default: 'https://youtube.com/pinecrest'
  },
  themePrimaryColor: {
    type: String,
    trim: true,
    default: '#0f172a'
  },
  themeSecondaryColor: {
    type: String,
    trim: true,
    default: '#2563eb'
  },
  admissionsOpen: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Settings', settingsSchema);
