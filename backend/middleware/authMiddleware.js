const jwt = require('jsonwebtoken');
const User = require('../models/User');
const env = require('../config/environment');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');

const COOKIE_NAME = 'daan_manch_token';

const protect = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.[COOKIE_NAME];

  if (!token) {
    return sendResponse(res, 401, false, 'Authentication required. Please log in.');
  }

  let decoded;
  try {
    decoded = jwt.verify(token, env.jwtSecret);
  } catch (err) {
    return sendResponse(res, 401, false, 'Invalid or expired session. Please log in again.');
  }

  const user = await User.findById(decoded.id).select('-password');
  if (!user) {
    return sendResponse(res, 401, false, 'User account no longer exists.');
  }

  if (user.accountStatus === 'suspended') {
    return sendResponse(
      res,
      403,
      false,
      'Your account has been suspended. Please contact the administrator.'
    );
  }

  req.user = user;
  next();
});

module.exports = { protect, COOKIE_NAME };
