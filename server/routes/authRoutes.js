const express = require('express');
const router = express.Router();
const { login, logout, verifySession, updateSettings } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// Public route
router.post('/login', login);

// Protected routes
router.post('/logout', protect, logout);
router.get('/verify', protect, verifySession);
router.put('/settings', protect, updateSettings);

module.exports = router;
