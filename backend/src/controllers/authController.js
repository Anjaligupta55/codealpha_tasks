const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

// JWT generation tokens helpers
const generateTokens = (id) => {
  const accessToken = jwt.sign(
    { id }, 
    process.env.JWT_SECRET || 'super_secret_session_jwt_key_signature_128_bit', 
    { expiresIn: process.env.JWT_EXPIRE || '15m' }
  );

  const refreshToken = jwt.sign(
    { id }, 
    process.env.JWT_REFRESH_SECRET || 'super_secret_session_refresh_jwt_key_signature_256_bit', 
    { expiresIn: process.env.JWT_REFRESH_EXPIRE || '7d' }
  );

  return { accessToken, refreshToken };
};

// Set refresh token inside secure HttpOnly cookies
const sendTokenResponse = (user, statusCode, res) => {
  const { accessToken, refreshToken } = generateTokens(user._id);

  const cookieOptions = {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days matching token expire
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'Lax',
  };

  res.cookie('refreshToken', refreshToken, cookieOptions);

  res.status(statusCode).json({
    status: 'success',
    accessToken,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      status: user.status,
      verified: user.verified,
    },
  });
};

/**
 * Register User Accounts
 */
exports.register = asyncHandler(async (req, res, next) => {
  const { name, email, password } = req.body;

  // Check unique emails first
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return next(new AppError('This email is already registered on ConnectHub.', 400));
  }

  // Create User
  const verificationToken = crypto.randomBytes(32).toString('hex');
  const user = await User.create({
    name,
    email,
    password,
    verificationToken,
  });

  // Response with verification token mock details (to match frontend simulate verification click!)
  res.status(201).json({
    status: 'success',
    message: 'Registration successful! Verification instructions sent.',
    verificationToken,
  });
});

/**
 * Login User Accounts
 */
exports.login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new AppError('Please provide email and password.', 400));
  }

  // Find User with password included explicitly
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return next(new AppError('Invalid email credentials or password.', 401));
  }

  // Set online status
  user.status = 'online';
  await user.save();

  sendTokenResponse(user, 200, res);
});

/**
 * Logout User Sessions
 */
exports.logout = asyncHandler(async (req, res, next) => {
  // Clear refresh token cookies
  res.cookie('refreshToken', 'none', {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true,
  });

  if (req.user) {
    const user = await User.findById(req.user._id);
    if (user) {
      user.status = 'offline';
      await user.save();
    }
  }

  res.status(200).json({
    status: 'success',
    message: 'User logged out successfully.',
  });
});

/**
 * Refresh Tokens Rotation
 */
exports.refreshToken = asyncHandler(async (req, res, next) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    return next(new AppError('Refresh token not found. Please authenticate.', 401));
  }

  try {
    const decoded = jwt.verify(
      refreshToken, 
      process.env.JWT_REFRESH_SECRET || 'super_secret_session_refresh_jwt_key_signature_256_bit'
    );

    const user = await User.findById(decoded.id);
    if (!user) {
      return next(new AppError('User belonging to refresh key no longer exists.', 401));
    }

    sendTokenResponse(user, 200, res);
  } catch (error) {
    return next(new AppError('Invalid or expired refresh token signature.', 401));
  }
});

/**
 * Request Password reset email
 */
exports.forgotPassword = asyncHandler(async (req, res, next) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return next(new AppError('No user account matches this email.', 404));
  }

  // Create temporary token
  const resetToken = crypto.randomBytes(32).toString('hex');
  user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
  user.resetPasswordExpire = Date.now() + 10 * 60 * 1000; // 10 minutes expire

  await user.save();

  res.status(200).json({
    status: 'success',
    message: 'Reset instructions sent successfully.',
    resetToken,
  });
});

/**
 * Reset Credentials Passcode
 */
exports.resetPassword = asyncHandler(async (req, res, next) => {
  const { token, password } = req.body;

  const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!user) {
    return next(new AppError('Token invalid or expired.', 400));
  }

  // Save new credentials
  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  await user.save();

  res.status(200).json({
    status: 'success',
    message: 'Credentials update success.',
  });
});

/**
 * Verify Email validation tokens
 */
exports.verifyEmail = asyncHandler(async (req, res, next) => {
  const { token } = req.body;

  const user = await User.findOne({ verificationToken: token });
  if (!user) {
    return next(new AppError('Invalid verification token details.', 400));
  }

  user.verified = true;
  user.verificationToken = undefined;
  await user.save();

  res.status(200).json({
    status: 'success',
    message: 'Your email has been verified successfully.',
  });
});
