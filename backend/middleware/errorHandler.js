/**
 * Centralized error handler middleware.
 * All routes should pass errors through this handler.
 * Ensures consistent { success, data } response format.
 */

module.exports = (err, req, res, next) => {
  // Default status code
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map(val => val.message)
      .join(', ');
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    statusCode = 409;
    message = 'Duplicate field value entered. Please use a different value.';
  }

  // Mongoose CastError (invalid ObjectId)
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}.`;
  }

  // 404 for routes not found
  if (statusCode === 404) {
    message = 'Route not found';
  }

  return res.status(statusCode).json({
    success: false,
    data: { error: message }
  });
};
