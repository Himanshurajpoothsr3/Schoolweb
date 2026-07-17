const express = require('express');
const router = express.Router();
const { getTeachers, createTeacher, updateTeacher, deleteTeacher } = require('../controllers/teacherController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public route to view faculty members
router.get('/', getTeachers);

// Protected routes to modify teacher profiles (Admins only)
router.post('/', protect, upload.single('photo'), createTeacher);
router.put('/:id', protect, upload.single('photo'), updateTeacher);
router.delete('/:id', protect, deleteTeacher);

module.exports = router;
