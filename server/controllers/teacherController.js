const Teacher = require('../models/Teacher');
const cloudinary = require('../config/cloudinary');

// Helper to upload a buffer to Cloudinary
const uploadBufferToCloudinary = (fileBuffer, folderName) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: folderName || 'school_cms_teachers' },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );
    uploadStream.end(fileBuffer);
  });
};

// @desc    Get all teachers
// @route   GET /api/teachers
// @access  Public
const getTeachers = async (req, res, next) => {
  try {
    const teachers = await Teacher.find({}).sort({ displayOrder: 1, createdAt: 1 });
    res.status(200).json({
      success: true,
      count: teachers.length,
      data: teachers
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new teacher
// @route   POST /api/teachers
// @access  Private
const createTeacher = async (req, res, next) => {
  try {
    const { name, designation, subject, experience, qualification, description, displayOrder } = req.body;

    if (!name || !subject) {
      res.status(400);
      return next(new Error('Please provide teacher name and subject'));
    }

    let photoUrl = '';
    let photoCloudinaryId = '';

    if (req.file) {
      const result = await uploadBufferToCloudinary(req.file.buffer, 'school_cms_teachers');
      photoUrl = result.secure_url;
      photoCloudinaryId = result.public_id;
    }

    const teacher = await Teacher.create({
      name,
      designation,
      subject,
      experience,
      qualification,
      description,
      displayOrder: parseInt(displayOrder, 10) || 0,
      photoUrl,
      photoCloudinaryId
    });

    res.status(201).json({
      success: true,
      message: 'Teacher profile created successfully',
      data: teacher
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a teacher profile
// @route   PUT /api/teachers/:id
// @access  Private
const updateTeacher = async (req, res, next) => {
  try {
    let teacher = await Teacher.findById(req.params.id);
    if (!teacher) {
      res.status(404);
      return next(new Error('Teacher profile not found'));
    }

    const fieldsToUpdate = ['name', 'designation', 'subject', 'experience', 'qualification', 'description', 'displayOrder'];
    fieldsToUpdate.forEach(field => {
      if (req.body[field] !== undefined) {
        if (field === 'displayOrder') {
          teacher[field] = parseInt(req.body[field], 10) || 0;
        } else {
          teacher[field] = req.body[field];
        }
      }
    });

    // If new photo is uploaded
    if (req.file) {
      // Delete old photo from Cloudinary
      if (teacher.photoCloudinaryId) {
        await cloudinary.uploader.destroy(teacher.photoCloudinaryId);
      }

      // Upload new photo
      const result = await uploadBufferToCloudinary(req.file.buffer, 'school_cms_teachers');
      teacher.photoUrl = result.secure_url;
      teacher.photoCloudinaryId = result.public_id;
    }

    await teacher.save();

    res.status(200).json({
      success: true,
      message: 'Teacher profile updated successfully',
      data: teacher
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a teacher profile
// @route   DELETE /api/teachers/:id
// @access  Private
const deleteTeacher = async (req, res, next) => {
  try {
    const teacher = await Teacher.findById(req.params.id);
    if (!teacher) {
      res.status(404);
      return next(new Error('Teacher profile not found'));
    }

    // Delete photo from Cloudinary
    if (teacher.photoCloudinaryId) {
      await cloudinary.uploader.destroy(teacher.photoCloudinaryId);
    }

    await teacher.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Teacher profile deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTeachers,
  createTeacher,
  updateTeacher,
  deleteTeacher
};
