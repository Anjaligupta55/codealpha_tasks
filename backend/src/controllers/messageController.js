const Message = require('../models/Message');
const asyncHandler = require('../utils/asyncHandler');

/**
 * Get messages history for a room
 */
exports.getMessages = asyncHandler(async (req, res, next) => {
  const { meetingId } = req.params;

  const messages = await Message.find({ meetingId })
    .populate('sender', 'name email avatar status')
    .sort('createdAt');

  res.status(200).json({
    status: 'success',
    messages,
  });
});

/**
 * Send Message to a huddle chat feed database log
 */
exports.sendMessage = asyncHandler(async (req, res, next) => {
  const { meetingId } = req.params;
  const { message, replyTo, replyText } = req.body;

  const newMessage = await Message.create({
    meetingId,
    sender: req.user._id,
    message,
    replyTo: replyTo || null,
    replyText: replyText || null,
  });

  const populatedMessage = await Message.findById(newMessage._id).populate(
    'sender',
    'name email avatar status'
  );

  res.status(201).json({
    status: 'success',
    message: populatedMessage,
  });
});
