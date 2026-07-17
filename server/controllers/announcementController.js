const Announcement = require('../models/Announcement');

// Helper to format date (e.g., "July 2026")
const getAutoDate = () => {
  const now = new Date();
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return `${months[now.getMonth()]} ${now.getFullYear()}`;
};

// Helper to format time (e.g., "06:05 PM")
const getAutoTime = () => {
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'
  minutes = minutes < 10 ? '0' + minutes : minutes;
  return `${hours}:${minutes} ${ampm}`;
};

// @desc    Get all announcements
// @route   GET /api/announcements
// @access  Public
const getAnnouncements = async (req, res, next) => {
  try {
    // Sort announcements by:
    // 1. Pinned status (pinned first)
    // 2. Priority index (higher priority first)
    // 3. Newest first (createdAt descending)
    const announcements = await Announcement.find({}).sort({
      pinned: -1,
      priority: -1,
      createdAt: -1
    });

    res.status(200).json({
      success: true,
      count: announcements.length,
      data: announcements
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new announcement
// @route   POST /api/announcements
// @access  Private
const createAnnouncement = async (req, res, next) => {
  try {
    const { cat, title, desc, link, linkText, pinned, priority, date, time } = req.body;

    if (!title || !desc) {
      res.status(400);
      return next(new Error('Please provide title and description'));
    }

    const annData = {
      cat: cat || 'General',
      title,
      desc,
      link: link || '',
      linkText: linkText || 'Read More',
      pinned: pinned === true || pinned === 'true',
      priority: parseInt(priority, 10) || 0,
      date: date && date.trim() !== '' ? date : getAutoDate(),
      time: time && time.trim() !== '' ? time : getAutoTime()
    };

    const announcement = await Announcement.create(annData);

    res.status(201).json({
      success: true,
      data: announcement
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update announcement
// @route   PUT /api/announcements/:id
// @access  Private
const updateAnnouncement = async (req, res, next) => {
  try {
    const { cat, title, desc, link, linkText, pinned, priority, date, time } = req.body;

    let announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
      res.status(404);
      return next(new Error('Announcement not found'));
    }

    const updateData = {
      cat: cat !== undefined ? cat : announcement.cat,
      title: title !== undefined ? title : announcement.title,
      desc: desc !== undefined ? desc : announcement.desc,
      link: link !== undefined ? link : announcement.link,
      linkText: linkText !== undefined ? linkText : announcement.linkText,
      pinned: pinned !== undefined ? (pinned === true || pinned === 'true') : announcement.pinned,
      priority: priority !== undefined ? parseInt(priority, 10) : announcement.priority,
      date: date !== undefined && date.trim() !== '' ? date : announcement.date,
      time: time !== undefined && time.trim() !== '' ? time : announcement.time
    };

    announcement = await Announcement.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: announcement
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete announcement
// @route   DELETE /api/announcements/:id
// @access  Private
const deleteAnnouncement = async (req, res, next) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
      res.status(404);
      return next(new Error('Announcement not found'));
    }

    await announcement.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Announcement deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement
};
