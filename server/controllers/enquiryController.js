const Enquiry = require('../models/Enquiry');
const Settings = require('../models/Settings');
const sendEmail = require('../utils/email');

// @desc    Submit a new contact/enquiry form
// @route   POST /api/enquiries
// @access  Public
const createEnquiry = async (req, res, next) => {
  try {
    const { 
      studentName, 
      parentName, 
      fatherName, 
      motherName, 
      phone, 
      whatsappNumber, 
      email, 
      targetClass, 
      city, 
      state, 
      previousSchool, 
      message, 
      preferredContactTime, 
      consent 
    } = req.body;

    // Form validation
    if (!studentName || !parentName || !fatherName || !phone || !whatsappNumber || !targetClass || !city || !state || !message || !consent) {
      res.status(400);
      return next(new Error('Please fill in all required fields and accept the consent terms.'));
    }

    // Get IP Address
    const ipAddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '';

    // Create enquiry in MongoDB
    const enquiry = await Enquiry.create({
      studentName,
      parentName,
      fatherName,
      motherName: motherName || '',
      phone,
      whatsappNumber,
      email: email || '',
      targetClass,
      city,
      state,
      previousSchool: previousSchool || '',
      message,
      preferredContactTime: preferredContactTime || '',
      consent: consent === true || consent === 'true',
      ipAddress
    });

    // Fetch school settings to retrieve contacts
    const settings = await Settings.findOne({});
    const schoolEmail = process.env.EMAIL_TO || settings?.email || 'admin@schoolcms.demo';
    const schoolName = settings?.schoolName || 'Oakridge International School';

    // Formatted date string
    const submissionDate = new Date(enquiry.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    // 1. Send instant email notification to School Administration
    const adminEmailHtml = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 650px; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.05);">
        <div style="background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); color: white; padding: 24px; text-align: center;">
          <h2 style="margin: 0; font-size: 22px; letter-spacing: 1px; font-weight: 800; text-transform: uppercase;">New Admission Enquiry</h2>
          <p style="margin: 6px 0 0 0; font-size: 13px; color: #38bdf8; font-weight: 600;">${schoolName}</p>
        </div>
        <div style="padding: 30px; color: #334155; line-height: 1.6; background-color: #ffffff;">
          <p style="margin-top: 0; font-size: 15px;">Hello Admissions Desk,</p>
          <p style="font-size: 15px;">A new student enquiry has been submitted. Details are recorded below:</p>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 14px;">
            <tr style="border-bottom: 1px solid #f1f5f9; background-color: #f8fafc;">
              <td style="padding: 12px; font-weight: bold; width: 180px; color: #475569;">Student Name:</td>
              <td style="padding: 12px; color: #0f172a; font-weight: 600;">${studentName}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 12px; font-weight: bold; color: #475569;">Parent Name:</td>
              <td style="padding: 12px; color: #0f172a;">${parentName}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9; background-color: #f8fafc;">
              <td style="padding: 12px; font-weight: bold; color: #475569;">Father Name:</td>
              <td style="padding: 12px; color: #0f172a;">${fatherName}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 12px; font-weight: bold; color: #475569;">Mother Name:</td>
              <td style="padding: 12px; color: #0f172a;">${motherName || 'N/A'}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9; background-color: #f8fafc;">
              <td style="padding: 12px; font-weight: bold; color: #475569;">Mobile Number:</td>
              <td style="padding: 12px; color: #0f172a;">${phone}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 12px; font-weight: bold; color: #475569;">WhatsApp Number:</td>
              <td style="padding: 12px; color: #0f172a;">${whatsappNumber}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9; background-color: #f8fafc;">
              <td style="padding: 12px; font-weight: bold; color: #475569;">Email Address:</td>
              <td style="padding: 12px; color: #0f172a;">${email || 'N/A'}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 12px; font-weight: bold; color: #475569;">Class Applying For:</td>
              <td style="padding: 12px; color: #2563eb; font-weight: bold;">${targetClass}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9; background-color: #f8fafc;">
              <td style="padding: 12px; font-weight: bold; color: #475569;">Location:</td>
              <td style="padding: 12px; color: #0f172a;">${city}, ${state}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 12px; font-weight: bold; color: #475569;">Previous School:</td>
              <td style="padding: 12px; color: #0f172a;">${previousSchool || 'N/A'}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9; background-color: #f8fafc;">
              <td style="padding: 12px; font-weight: bold; color: #475569;">Preferred Contact Time:</td>
              <td style="padding: 12px; color: #0f172a;">${preferredContactTime || 'N/A'}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9;">
              <td style="padding: 12px; font-weight: bold; color: #475569;">Submission Time:</td>
              <td style="padding: 12px; color: #64748b;">${submissionDate}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f1f5f9; background-color: #f8fafc;">
              <td style="padding: 12px; font-weight: bold; color: #475569;">IP Address:</td>
              <td style="padding: 12px; color: #64748b; font-family: monospace;">${ipAddress}</td>
            </tr>
            <tr>
              <td style="padding: 12px; font-weight: bold; color: #475569; vertical-align: top;">Message:</td>
              <td style="padding: 12px; color: #0f172a; white-space: pre-wrap;">${message}</td>
            </tr>
          </table>
          
          <div style="margin-top: 30px; text-align: center;">
            <a href="${req.protocol}://${req.get('host')}/admin" style="background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block; box-shadow: 0 4px 12px rgba(37,99,235,0.25);">Manage in Dashboard</a>
          </div>
        </div>
        <div style="background-color: #f8fafc; padding: 16px; text-align: center; font-size: 11px; color: #94a3b8; border-top: 1px solid #e2e8f0;">
          This is an automated notification. Please log in to your School CMS dashboard to respond.
        </div>
      </div>
    `;

    // Try sending email to admin
    sendEmail({
      to: schoolEmail,
      subject: `New Admission Enquiry - ${studentName}`,
      html: adminEmailHtml
    }).catch(err => {
      console.warn('[SMTP WARNING] Could not dispatch email notification to administration: ', err.message);
    });

    // 2. Send acknowledgment email to parent (if email is provided)
    if (email) {
      const parentEmailHtml = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.05);">
          <div style="background: linear-gradient(135deg, #059669 0%, #064e3b 100%); color: white; padding: 24px; text-align: center;">
            <h2 style="margin: 0; font-size: 20px; letter-spacing: 0.5px; font-weight: 700;">Enquiry Acknowledgment</h2>
            <p style="margin: 6px 0 0 0; font-size: 13px; color: #a7f3d0; font-weight: 600;">${schoolName}</p>
          </div>
          <div style="padding: 30px; color: #334155; line-height: 1.6; background-color: #ffffff;">
            <p style="margin-top: 0; font-size: 15px; font-weight: bold;">Dear Parent / Guardian,</p>
            <p style="font-size: 14px;">Thank you for your interest in <strong>${schoolName}</strong>. We have received your admission enquiry for <strong>${studentName}</strong> (applying for Class <strong>${targetClass}</strong>).</p>
            
            <p style="font-size: 14px; margin-top: 16px;">Our admissions team will review your submission and contact you within the next 24-48 business hours at <strong>${phone}</strong>.</p>
            
            <hr style="border: 0; border-top: 1px solid #f1f5f9; margin: 24px 0;" />
            <p style="font-size: 12px; color: #64748b; text-align: center;">If you have immediate questions, please call us directly at <strong>${settings?.phone || '+91 98765 43210'}</strong> or reply to this email.</p>
          </div>
          <div style="background-color: #f8fafc; padding: 15px; text-align: center; font-size: 11px; color: #94a3b8; border-top: 1px solid #e2e8f0;">
            Oakridge Academy Registrar Desk &bull; Shaping Thinkers, Nurturing Leaders
          </div>
        </div>
      `;

      sendEmail({
        to: email,
        subject: `We Received Your Admission Enquiry - ${schoolName}`,
        html: parentEmailHtml
      }).catch(err => {
        console.warn('[SMTP WARNING] Could not dispatch acknowledgment email to parent: ', err.message);
      });
    }

    res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully. An email notification has been dispatched.',
      data: enquiry
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all enquiries (Admin only)
// @route   GET /api/enquiries
// @access  Private
const getEnquiries = async (req, res, next) => {
  try {
    const { status, targetClass, search } = req.query;
    const filter = {};

    // 1. Filter by Status
    if (status) {
      filter.status = status;
    }

    // 2. Filter by Class
    if (targetClass) {
      filter.targetClass = targetClass;
    }

    // 3. Search query (matches studentName, parentName, phone, or email)
    if (search) {
      filter.$or = [
        { studentName: { $regex: search, $options: 'i' } },
        { parentName: { $regex: search, $options: 'i' } },
        { fatherName: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { whatsappNumber: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } }
      ];
    }

    const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: enquiries.length,
      data: enquiries
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update enquiry status and notes (Admin only)
// @route   PUT /api/enquiries/:id
// @access  Private
const updateEnquiryStatus = async (req, res, next) => {
  try {
    const { status, notes } = req.body;

    let enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) {
      res.status(404);
      return next(new Error('Enquiry record not found'));
    }

    if (status !== undefined) {
      enquiry.status = status;
    }
    if (notes !== undefined) {
      enquiry.notes = notes;
    }

    await enquiry.save();

    res.status(200).json({
      success: true,
      message: 'Enquiry record updated successfully',
      data: enquiry
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete enquiry (Admin only)
// @route   DELETE /api/enquiries/:id
// @access  Private
const deleteEnquiry = async (req, res, next) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) {
      res.status(404);
      return next(new Error('Enquiry record not found'));
    }

    await enquiry.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Enquiry record deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createEnquiry,
  getEnquiries,
  updateEnquiryStatus,
  deleteEnquiry
};
