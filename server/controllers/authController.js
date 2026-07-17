const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

// Helper function to generate token and set cookie
const generateTokenAndResponse = (res, adminId, rememberMe) => {
  const token = jwt.sign({ id: adminId }, process.env.JWT_SECRET, {
    expiresIn: rememberMe ? '30d' : '1d'
  });

  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge: rememberMe ? 30 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000 // 30 days or 1 day
  };

  res.cookie('token', token, cookieOptions);

  return token;
};

// @desc    Admin login
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res, next) => {
  try {
    const { username, password, rememberMe } = req.body;

    if (!username || !password) {
      res.status(400);
      return next(new Error('Please provide both username and password'));
    }

    const admin = await Admin.findOne({ username });
    if (!admin) {
      res.status(401);
      return next(new Error('Invalid username or password'));
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      res.status(401);
      return next(new Error('Invalid username or password'));
    }

    const token = generateTokenAndResponse(res, admin._id, rememberMe);

    res.status(200).json({
      success: true,
      token,
      admin: {
        id: admin._id,
        username: admin.username
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Admin logout
// @route   POST /api/auth/logout
// @access  Private
const logout = async (req, res, next) => {
  try {
    res.cookie('token', '', {
      httpOnly: true,
      expires: new Date(0),
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax'
    });

    res.status(200).json({
      success: true,
      message: 'Logged out successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Verify admin token session
// @route   GET /api/auth/verify
// @access  Private
const verifySession = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      admin: {
        id: req.admin._id,
        username: req.admin.username
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update admin credentials
// @route   PUT /api/auth/settings
// @access  Private
const updateSettings = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const admin = await Admin.findById(req.admin._id);

    if (!admin) {
      res.status(404);
      return next(new Error('Admin account not found'));
    }

    if (username) {
      admin.username = username;
    }

    if (password) {
      admin.password = password;
    }

    await admin.save();

    res.status(200).json({
      success: true,
      message: 'Account credentials updated successfully',
      admin: {
        id: admin._id,
        username: admin.username
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  login,
  logout,
  verifySession,
  updateSettings
};
