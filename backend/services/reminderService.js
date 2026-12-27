const cron = require('node-cron');
const Donation = require('../models/Donation');
const User = require('../models/User');
const { createNotification } = require('./notificationService');
const env = require('../config/environment');

const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

const processPendingRequestReminders = async (now = new Date()) => {
  const cutoffDate = new Date(now.getTime() - TWENTY_FOUR_HOURS_MS);

  const eligibleDonations = await Donation.find({
    requestStatus: 'pending',
    reminderSentAt: null,
    createdAt: { $lte: cutoffDate }
  }).select('_id donationRef recipient recipientRole');

  let sentCount = 0;

  for (const donation of eligibleDonations) {
    // Atomic update ensures only one reminder is ever sent even under concurrency
    const claimed = await Donation.findOneAndUpdate(
      {
        _id: donation._id,
        requestStatus: 'pending',
        reminderSentAt: null
      },
      {
        $set: { reminderSentAt: now }
      },
      { new: true }
    );

    if (!claimed) continue;

    const actionUrl =
      claimed.recipientRole === 'ngo'
        ? `/ngo/requests/${claimed._id}`
        : `/beneficiary/requests/${claimed._id}`;

    await createNotification({
      recipientId: claimed.recipient,
      type: 'pending_request_reminder',
      title: 'Pending Donation Request Reminder',
      message: `Donation request ${claimed.donationRef} has been awaiting your response for over 24 hours. Please review and accept it when ready.`,
      relatedDonation: claimed._id,
      actionUrl
    });

    sentCount += 1;
  }

  return sentCount;
};

const addMonths = (date, months) => {
  const next = new Date(date);
  next.setMonth(next.getMonth() + months);
  return next;
};

const processRecurringDonationReminders = async (now = new Date()) => {
  const eligibleDonors = await User.find({
    role: 'donor',
    accountStatus: 'active',
    'donorProfile.reminders.enabled': true,
    'donorProfile.reminders.nextReminderAt': { $lte: now }
  }).select('_id email fullName donorProfile.reminders');

  let sentCount = 0;

  for (const donor of eligibleDonors) {
    const interval = donor.donorProfile?.reminders?.intervalMonths || 3;
    const nextDate = addMonths(now, interval);

    // Atomically advance nextReminderAt before sending to prevent duplicate sends
    const updated = await User.findOneAndUpdate(
      {
        _id: donor._id,
        'donorProfile.reminders.enabled': true,
        'donorProfile.reminders.nextReminderAt': { $lte: now }
      },
      {
        $set: {
          'donorProfile.reminders.lastRemindedAt': now,
          'donorProfile.reminders.nextReminderAt': nextDate
        }
      },
      { new: true }
    );

    if (!updated) continue;

    await createNotification({
      recipientId: donor._id,
      recipientEmail: donor.email,
      recipientName: donor.fullName,
      type: 'recurring_donation_reminder',
      title: 'Time to Give Again?',
      message:
        'This is your optional reminder from Daan Manch. If you have unused, clean clothes or household items, consider creating a new donation to help someone in need.',
      actionUrl: '/donor/donations/new'
    });

    sentCount += 1;
  }

  return sentCount;
};

const startSchedulers = () => {
  if (env.nodeEnv === 'test') {
    return;
  }

  // Check pending donation requests every 15 minutes
  cron.schedule('*/15 * * * *', async () => {
    try {
      await processPendingRequestReminders();
    } catch (err) {
      console.error('Pending reminder scheduler error:', err.message);
    }
  });

  // Check recurring donor reminders daily at 9:00 AM
  cron.schedule('0 9 * * *', async () => {
    try {
      await processRecurringDonationReminders();
    } catch (err) {
      console.error('Recurring reminder scheduler error:', err.message);
    }
  });
};

module.exports = {
  processPendingRequestReminders,
  processRecurringDonationReminders,
  startSchedulers,
  addMonths
};
