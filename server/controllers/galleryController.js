const cloudinary = require('../config/cloudinary');
const Gallery = require('../models/Gallery');

// Helper to upload a buffer to Cloudinary
const uploadBufferToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: 'sns_college_gallery' },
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

// @desc    Get all gallery images
// @route   GET /api/gallery
// @access  Public
const getGallery = async (req, res, next) => {
  try {
    const images = await Gallery.find({}).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: images.length,
      data: images
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Upload multiple gallery images
// @route   POST /api/gallery/upload
// @access  Private
const uploadImages = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      res.status(400);
      return next(new Error('Please upload at least one image file'));
    }

    const { caption, sub } = req.body;
    const uploadedImages = [];

    // Loop through all uploaded files and upload to Cloudinary
    for (const file of req.files) {
      const result = await uploadBufferToCloudinary(file.buffer);

      const newImage = await Gallery.create({
        url: result.secure_url,
        cloudinary_id: result.public_id,
        caption: caption || file.originalname.split('.')[0] || 'Image',
        sub: sub || 'Campus Life'
      });

      uploadedImages.push(newImage);
    }

    res.status(201).json({
      success: true,
      message: `${uploadedImages.length} images uploaded successfully`,
      data: uploadedImages
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update gallery image metadata (Rename / Update Captions)
// @route   PUT /api/gallery/:id
// @access  Private
const updateImage = async (req, res, next) => {
  try {
    const { caption, sub } = req.body;

    let image = await Gallery.findById(req.params.id);
    if (!image) {
      res.status(404);
      return next(new Error('Gallery image not found'));
    }

    image.caption = caption !== undefined ? caption : image.caption;
    image.sub = sub !== undefined ? sub : image.sub;

    await image.save();

    res.status(200).json({
      success: true,
      message: 'Image captions updated successfully',
      data: image
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete gallery image
// @route   DELETE /api/gallery/:id
// @access  Private
const deleteImage = async (req, res, next) => {
  try {
    const image = await Gallery.findById(req.params.id);
    if (!image) {
      res.status(404);
      return next(new Error('Gallery image not found'));
    }

    // Delete image from Cloudinary
    if (image.cloudinary_id) {
      await cloudinary.uploader.destroy(image.cloudinary_id);
    }

    // Delete from DB
    await image.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Gallery image deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getGallery,
  uploadImages,
  updateImage,
  deleteImage
};
