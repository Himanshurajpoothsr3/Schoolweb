const multer = require('multer');

// Configure memory storage to allow direct buffer streaming to Cloudinary
const storage = multer.memoryStorage();

// File filter to allow only image uploads
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed!'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB maximum size limit
  }
});

module.exports = upload;
