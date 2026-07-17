const express = require('express');
const router = express.Router();
const { createEnquiry, getEnquiries, updateEnquiryStatus, deleteEnquiry } = require('../controllers/enquiryController');
const { protect } = require('../middleware/auth');

// Public route to submit contact/admission form
router.post('/', createEnquiry);

// Protected routes to manage enquiries (Admins only)
router.get('/', protect, getEnquiries);
router.put('/:id', protect, updateEnquiryStatus);
router.delete('/:id', protect, deleteEnquiry);

module.exports = router;
