const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

/**
 * Get profile details for authenticated user
 */
exports.getMe = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user.id);
  res.status(200).json({
    status: 'success',
    user,
  });
});

/**
 * Update authenticated user profile properties (Name, role, status)
 */
exports.updateMe = asyncHandler(async (req, res, next) => {
  const { name, avatar, status } = req.body;

  // Filter allowed fields to update
  const updateData = {};
  if (name) updateData.name = name;
  if (avatar) updateData.avatar = avatar;
  if (status) updateData.status = status;

  const updatedUser = await User.findByIdAndUpdate(req.user.id, updateData, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    status: 'success',
    user: updatedUser,
  });
});

/**
 * Search/List workspace users
 */
exports.getAllUsers = asyncHandler(async (req, res, next) => {
  const users = await User.find({}).select('-password');
  res.status(200).json({
    status: 'success',
    users,
  });
});
