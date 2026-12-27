const Notification = require('../models/Notification');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');

// GET /api/notifications
const getMyNotifications = asyncHandler(async (req, res) => {
  const { page = 1, limit = 25, unreadOnly } = req.query;
  const filter = { recipient: req.user._id };
  if (unreadOnly === 'true') filter.isRead = false;

  const skip = (Number(page) - 1) * Number(limit);
  const [notifications, total, unreadCount] = await Promise.all([
    Notification.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Notification.countDocuments(filter),
    Notification.countDocuments({ recipient: req.user._id, isRead: false })
  ]);

  return sendResponse(
    res,
    200,
    true,
    'Notifications retrieved.',
    { notifications, unreadCount },
    { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) }
  );
});

// GET /api/notifications/unread-count
const getUnreadCount = asyncHandler(async (req, res) => {
  const unreadCount = await Notification.countDocuments({
    recipient: req.user._id,
    isRead: false
  });
  return sendResponse(res, 200, true, 'Unread count retrieved.', { unreadCount });
});

// PATCH /api/notifications/:notificationId/read
const markAsRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.notificationId, recipient: req.user._id },
    { $set: { isRead: true, readAt: new Date() } },
    { new: true }
  );

  if (!notification) {
    return sendResponse(res, 404, false, 'Notification not found.');
  }

  return sendResponse(res, 200, true, 'Notification marked as read.', { notification });
});

// PATCH /api/notifications/read-all
const markAllAsRead = asyncHandler(async (req, res) => {
  await Notification.updateMany(
    { recipient: req.user._id, isRead: false },
    { $set: { isRead: true, readAt: new Date() } }
  );

  return sendResponse(res, 200, true, 'All notifications marked as read.');
});

module.exports = {
  getMyNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead
};
