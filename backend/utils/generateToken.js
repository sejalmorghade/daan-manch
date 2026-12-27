const jwt = require('jsonwebtoken');
const env = require('../config/environment');

const generateToken = (userId, role) => {
  return jwt.sign({ id: userId, role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn
  });
};

const getCookieOptions = () => {
  return {
    httpOnly: true,
    secure: env.cookieSecure || env.nodeEnv === 'production',
    sameSite: env.nodeEnv === 'production' ? 'strict' : 'lax',
    maxAge: 24 * 60 * 60 * 1000 // 1 day
  };
};

module.exports = { generateToken, getCookieOptions };
