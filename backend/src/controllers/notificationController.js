const Notification = require('../models/Notification');
const asyncHandler = require('../utils/asyncHandler');

/**
 * Get user huddle alerts and notifications
 */
exports.getNotifications = asyncHandler(async (req, res, next) => {
  const list = await Notification.find({ userId: req.user._id }).sort('-createdAt');
  
  res.status(200).json({
    status: 'success',
    notifications: list,
  });
});

/**
 * Mark all notifications as read
 */
exports.markAllRead = asyncHandler(async (req, res, next) => {
  await Notification.updateMany({ userId: req.user._id }, { unread: false });

  res.status(200).json({
    status: 'success',
    message: 'All notifications marked as read.',
  });
});

/**
 * Delete individual notification alert
 */
exports.deleteNotification = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  await Notification.findOneAndDelete({ _id: id, userId: req.user._id });

  res.status(200).json({
    status: 'success',
    message: 'Notification dismissed successfully.',
  });
});
