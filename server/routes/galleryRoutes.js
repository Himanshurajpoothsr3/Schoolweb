const express = require('express');
const router = express.Router();
const { getGallery, uploadImages, updateImage, deleteImage } = require('../controllers/galleryController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public route to view gallery
router.get('/', getGallery);

// Protected routes to modify gallery (Admins only)
// Limit upload to 10 images at a time
router.post('/upload', protect, upload.array('images', 10), uploadImages);
router.put('/:id', protect, updateImage);
router.delete('/:id', protect, deleteImage);

module.exports = router;
