const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

/**
 * Middleware ensuring endpoint routes are protected under valid JWT bearer signatures
 */
const protect = asyncHandler(async (req, res, next) => {
  let token;

  // Extract token from bearer header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies && req.cookies.accessToken) {
    token = req.cookies.accessToken; // Fallback to HTTP-only cookie
  }

  if (!token) {
    return next(new AppError('You are not logged in. Please log in to request this page.', 401));
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'super_secret_session_jwt_key_signature_128_bit');

    // Retrieve active User
    const currentUser = await User.findById(decoded.id);
    if (!currentUser) {
      return next(new AppError('The user belonging to this session token no longer exists.', 401));
    }

    // Grant access to route
    req.user = currentUser;
    next();
  } catch (error) {
    return next(new AppError('Invalid or expired token validation signature.', 401));
  }
});

/**
 * Restrict route permissions to administrative roles
 */
const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(new AppError('You do not possess permission access keys for this resource.', 403));
    }
    next();
  };
};

module.exports = {
  protect,
  restrictTo,
};
