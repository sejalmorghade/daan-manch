const multer = require('multer');
const env = require('../config/environment');

const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`
  });
};

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';

  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path || 'identifier'} format`;
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    statusCode = 409;
    const fields = Object.keys(err.keyPattern || {});
    if (fields.includes('email')) {
      message = 'An account with this email address already exists.';
    } else if (fields.includes('donation')) {
      message = 'Feedback has already been submitted for this donation.';
    } else if (fields.includes('name')) {
      message = 'A record with this name already exists.';
    } else {
      message = 'Duplicate record already exists.';
    }
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    statusCode = 400;
    const messages = Object.values(err.errors).map((val) => val.message);
    message = messages[0] || 'Validation error';
  }

  // Multer errors
  if (err instanceof multer.MulterError) {
    statusCode = 400;
    if (err.code === 'LIMIT_FILE_SIZE') {
      message = 'Uploaded file exceeds the maximum allowed file size.';
    } else if (err.code === 'LIMIT_FILE_COUNT') {
      message = 'Too many files uploaded.';
    } else {
      message = err.message || 'File upload error.';
    }
  }

  if (env.nodeEnv !== 'test') {
    console.error(`[Error ${statusCode}]:`, err.message);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(env.nodeEnv === 'development' && statusCode === 500 ? { stack: err.stack } : {})
  });
};

module.exports = { notFoundHandler, errorHandler };
