const nodemailer = require('nodemailer');

/**
 * Utility function to send HTML emails using SMTP configurations
 * If configuration is missing, it falls back to console logging and resolves success.
 */
const sendEmail = async ({ to, subject, html }) => {
  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT || 587;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.EMAIL_FROM || 'no-reply@schoolcms.demo';

  if (!host || !user || !pass) {
    console.log('\n==================================================');
    console.log('[MOCK EMAIL TRIGGERED] (Set SMTP_HOST, SMTP_USER, SMTP_PASS to send real emails)');
    console.log(`TO: ${to}`);
    console.log(`SUBJECT: ${subject}`);
    console.log(`CONTENT SUMMARY: New Enquiry Received.`);
    console.log('==================================================\n');
    return { success: true, message: 'Mock email logged successfully' };
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: parseInt(port, 10) === 465, // true for 465, false for other ports
      auth: {
        user,
        pass
      }
    });

    const info = await transporter.sendMail({
      from: `School CMS Panel <${from}>`,
      to,
      subject,
      html
    });

    console.log(`[INFO] Email sent successfully: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error(`[ERROR] SendEmail failed: ${error.message}`);
    // Resolve success: false rather than throwing error, to let database saves succeed
    return { success: false, error: error.message };
  }
};

module.exports = sendEmail;
