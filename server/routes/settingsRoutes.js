const express = require('express');
const router = express.Router();
const { getSettings, updateSettings, uploadLogo, uploadPrincipalPhoto } = require('../controllers/settingsController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public route to retrieve configurations
router.get('/', getSettings);

// Protected routes to modify settings (Admins only)
router.put('/', protect, updateSettings);
router.post('/logo', protect, upload.single('logo'), uploadLogo);
router.post('/principal-photo', protect, upload.single('principalPhoto'), uploadPrincipalPhoto);

module.exports = router;
