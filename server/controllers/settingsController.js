const Settings = require('../models/Settings');
const cloudinary = require('../config/cloudinary');

// Helper to upload a buffer to Cloudinary
const uploadBufferToCloudinary = (fileBuffer, folderName) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: folderName || 'school_cms_settings' },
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

// @desc    Get school configuration settings
// @route   GET /api/settings
// @access  Public
const getSettings = async (req, res, next) => {
  try {
    let settings = await Settings.findOne({});
    
    // Seed default settings document if database does not contain one
    if (!settings) {
      settings = await Settings.create({});
      console.log('[INFO] Seeding default configuration settings in MongoDB');
    }

    res.status(200).json({
      success: true,
      data: settings
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update school configuration settings
// @route   PUT /api/settings
// @access  Private
const updateSettings = async (req, res, next) => {
  try {
    let settings = await Settings.findOne({});
    if (!settings) {
      settings = await Settings.create({});
    }

    // Update setting parameters dynamically
    const fieldsToUpdate = [
      'schoolName', 'shortName', 'address', 'phone', 'email', 
      'emergencyNumber', 'mapsUrl', 'workingHours', 'principalName', 
      'principalMessage', 'aboutUs', 'history', 'vision', 'mission',
      'facebookUrl', 'twitterUrl', 'instagramUrl', 'youtubeUrl',
      'themePrimaryColor', 'themeSecondaryColor', 'admissionsOpen'
    ];

    fieldsToUpdate.forEach(field => {
      if (req.body[field] !== undefined) {
        settings[field] = req.body[field];
      }
    });

    await settings.save();

    res.status(200).json({
      success: true,
      message: 'School settings updated successfully',
      data: settings
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Upload school logo
// @route   POST /api/settings/logo
// @access  Private
const uploadLogo = async (req, res, next) => {
  try {
    if (!req.file) {
      res.status(400);
      return next(new Error('Please upload an image file for the school logo'));
    }

    let settings = await Settings.findOne({});
    if (!settings) {
      settings = await Settings.create({});
    }

    // Delete old logo from Cloudinary if it exists
    if (settings.logoCloudinaryId) {
      await cloudinary.uploader.destroy(settings.logoCloudinaryId);
    }

    // Upload new logo buffer
    const result = await uploadBufferToCloudinary(req.file.buffer, 'school_cms_brand');

    settings.logoUrl = result.secure_url;
    settings.logoCloudinaryId = result.public_id;
    await settings.save();

    res.status(200).json({
      success: true,
      message: 'School logo uploaded successfully',
      logoUrl: settings.logoUrl
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Upload principal photo
// @route   POST /api/settings/principal-photo
// @access  Private
const uploadPrincipalPhoto = async (req, res, next) => {
  try {
    if (!req.file) {
      res.status(400);
      return next(new Error('Please upload an image file for the principal photo'));
    }

    let settings = await Settings.findOne({});
    if (!settings) {
      settings = await Settings.create({});
    }

    // Delete old photo from Cloudinary if exists
    if (settings.principalPhotoCloudinaryId) {
      await cloudinary.uploader.destroy(settings.principalPhotoCloudinaryId);
    }

    // Upload new photo
    const result = await uploadBufferToCloudinary(req.file.buffer, 'school_cms_principal');

    settings.principalPhotoUrl = result.secure_url;
    settings.principalPhotoCloudinaryId = result.public_id;
    await settings.save();

    res.status(200).json({
      success: true,
      message: 'Principal photo uploaded successfully',
      principalPhotoUrl: settings.principalPhotoUrl
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSettings,
  updateSettings,
  uploadLogo,
  uploadPrincipalPhoto
};
