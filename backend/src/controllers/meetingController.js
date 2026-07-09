const Meeting = require('../models/Meeting');
const User = require('../models/User');
const Notification = require('../models/Notification');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { v4: uuidv4 } = require('uuid');

/**
 * Create Huddle Room Session
 */
exports.createMeeting = asyncHandler(async (req, res, next) => {
  const { meetingName, description, customId } = req.body;

  const meetingId = customId || `CH-${uuidv4().substring(0, 8).toUpperCase()}`;

  // Check unique meetingIds first
  const existingMeeting = await Meeting.findOne({ meetingId });
  if (existingMeeting) {
    return next(new AppError('Room namespace ID already exists.', 400));
  }

  const meeting = await Meeting.create({
    meetingId,
    meetingName,
    description: description || '',
    host: req.user._id,
    participants: [{ user: req.user._id, role: 'host' }],
    status: 'scheduled',
  });

  res.status(201).json({
    status: 'success',
    meeting,
  });
});

/**
 * Retrieve Session details by Room ID
 */
exports.getMeetingDetails = asyncHandler(async (req, res, next) => {
  const { meetingId } = req.params;

  const meeting = await Meeting.findOne({ meetingId })
    .populate('host', 'name email avatar status')
    .populate('participants.user', 'name email avatar status');

  if (!meeting) {
    return next(new AppError('No meeting room matching this ID found.', 404));
  }

  res.status(200).json({
    status: 'success',
    meeting,
  });
});

/**
 * Join meeting room huddle
 */
exports.joinMeeting = asyncHandler(async (req, res, next) => {
  const { meetingId } = req.params;

  const meeting = await Meeting.findOne({ meetingId });
  if (!meeting) {
    return next(new AppError('Meeting session room not found.', 404));
  }

  // Set active status if joining host
  if (meeting.status === 'scheduled') {
    meeting.status = 'active';
    meeting.startedAt = new Date();
  }

  // Check if user is already registered in participant list
  const isParticipant = meeting.participants.some(
    (p) => p.user.toString() === req.user._id.toString()
  );

  if (!isParticipant) {
    meeting.participants.push({
      user: req.user._id,
      role: 'guest',
    });
  }

  await meeting.save();

  res.status(200).json({
    status: 'success',
    meeting,
  });
});

/**
 * Leave/Disconnect from room huddle
 */
exports.leaveMeeting = asyncHandler(async (req, res, next) => {
  const { meetingId } = req.params;

  const meeting = await Meeting.findOne({ meetingId });
  if (!meeting) {
    return next(new AppError('Meeting room not found.', 404));
  }

  // Remove guest participant if needed, or toggle status if host terminates
  const isHost = meeting.host.toString() === req.user._id.toString();
  if (isHost) {
    meeting.status = 'concluded';
    meeting.endedAt = new Date();
  }

  await meeting.save();

  res.status(200).json({
    status: 'success',
    message: 'Left meeting room successfully.',
  });
});

/**
 * Retrieve User Meeting HistoryConcluded
 */
exports.getMeetingHistory = asyncHandler(async (req, res, next) => {
  const history = await Meeting.find({
    $or: [
      { host: req.user._id },
      { 'participants.user': req.user._id },
    ],
  })
    .populate('host', 'name email avatar')
    .sort('-createdAt');

  res.status(200).json({
    status: 'success',
    history,
  });
});

/**
 * Delete scheduled or active huddle rooms
 */
exports.deleteMeeting = asyncHandler(async (req, res, next) => {
  const { meetingId } = req.params;

  const meeting = await Meeting.findOne({ meetingId });
  if (!meeting) {
    return next(new AppError('Meeting room not found.', 404));
  }

  // Ensure owner delete keys matches host
  if (meeting.host.toString() !== req.user._id.toString()) {
    return next(new AppError('You lack credentials authorization to delete this huddle.', 403));
  }

  await Meeting.findOneAndDelete({ meetingId });

  res.status(200).json({
    status: 'success',
    message: 'Meeting room destroyed successfully.',
  });
});

/**
 * Invite User accounts to a meeting room huddle
 */
exports.inviteUser = asyncHandler(async (req, res, next) => {
  const { meetingId } = req.params;
  const { inviteEmail } = req.body;

  const targetUser = await User.findOne({ email: inviteEmail });
  if (!targetUser) {
    return next(new AppError('teammate email is not registered on ConnectHub.', 404));
  }

  // Write a notification alert
  await Notification.create({
    userId: targetUser._id,
    type: 'invitation',
    title: 'Huddle Room Invitation',
    desc: `${req.user.name} invited you to join a huddle room sync.`,
    timeline: 'Today',
    unread: true,
    sender: req.user.name,
  });

  res.status(200).json({
    status: 'success',
    message: `Invitation notification sent to ${inviteEmail}`,
  });
});
