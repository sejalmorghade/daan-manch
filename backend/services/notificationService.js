const Notification = require('../models/Notification');
const User = require('../models/User');
const { sendEmail } = require('./emailService');

const createNotification = async ({
  recipientId,
  recipientEmail = null,
  recipientName = null,
  type,
  title,
  message,
  relatedDonation = null,
  relatedComplaint = null,
  sendEmailNotification = true,
  actionUrl = ''
}) => {
  try {
    const notification = await Notification.create({
      recipient: recipientId,
      type,
      title,
      message,
      relatedDonation,
      relatedComplaint,
      emailStatus: sendEmailNotification ? 'pending' : 'skipped'
    });

    if (sendEmailNotification) {
      let email = recipientEmail;
      let name = recipientName;

      if (!email) {
        const user = await User.findById(recipientId).select('email fullName');
        if (user) {
          email = user.email;
          name = user.fullName;
        }
      }

      const emailResult = await sendEmail({
        to: email,
        recipientName: name,
        subject: title,
        title,
        message,
        actionUrl
      });

      notification.emailStatus = emailResult.status;
      notification.emailSentAt = emailResult.sentAt;
      await notification.save();
    }

    return notification;
  } catch (err) {
    console.error('Notification creation error (non-fatal):', err.message);
    return null;
  }
};

const notifyAdmins = async ({
  type,
  title,
  message,
  relatedDonation = null,
  relatedComplaint = null,
  actionUrl = '/admin/dashboard'
}) => {
  try {
    const admins = await User.find({ role: 'admin', accountStatus: 'active' }).select(
      '_id email fullName'
    );
    await Promise.all(
      admins.map((admin) =>
        createNotification({
          recipientId: admin._id,
          recipientEmail: admin.email,
          recipientName: admin.fullName,
          type,
          title,
          message,
          relatedDonation,
          relatedComplaint,
          sendEmailNotification: true,
          actionUrl
        })
      )
    );
  } catch (err) {
    console.error('Admin notification error (non-fatal):', err.message);
  }
};

module.exports = { createNotification, notifyAdmins };
