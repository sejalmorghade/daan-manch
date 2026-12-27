const crypto = require('crypto');
const env = require('../config/environment');
const sendResponse = require('../utils/sendResponse');

const CSRF_COOKIE_NAME = 'XSRF-TOKEN';
const CSRF_HEADER_NAME = 'x-csrf-token';

const generateCsrfToken = () => crypto.randomBytes(32).toString('hex');

const setCsrfCookie = (res, token) => {
  res.cookie(CSRF_COOKIE_NAME, token, {
    httpOnly: false, // Readable by frontend JS to send in X-CSRF-Token header
    secure: env.cookieSecure || env.nodeEnv === 'production',
    sameSite: env.nodeEnv === 'production' ? 'strict' : 'lax',
    maxAge: 24 * 60 * 60 * 1000
  });
};

const csrfProtection = (req, res, next) => {
  const safeMethods = ['GET', 'HEAD', 'OPTIONS'];
  if (safeMethods.includes(req.method)) {
    return next();
  }

  // Only enforce CSRF when cookie-based auth is present or on authenticated state-changing requests
  // Also enforce on login/register if CSRF cookie was issued, or require CSRF token when auth cookie is present
  const hasAuthCookie = Boolean(req.cookies?.daan_manch_token);
  const csrfCookie = req.cookies?.[CSRF_COOKIE_NAME];
  const csrfHeader = req.headers[CSRF_HEADER_NAME];

  if (!hasAuthCookie && req.path.startsWith('/api/auth/')) {
    // Public auth endpoints (login, register) can proceed even before first cookie,
    // OR if CSRF cookie is present, validate it
    if (!csrfCookie) {
      return next();
    }
  }

  if (!csrfCookie || !csrfHeader || csrfCookie !== csrfHeader) {
    return sendResponse(res, 403, false, 'Invalid or missing CSRF token.');
  }

  next();
};

module.exports = {
  CSRF_COOKIE_NAME,
  generateCsrfToken,
  setCsrfCookie,
  csrfProtection
};
