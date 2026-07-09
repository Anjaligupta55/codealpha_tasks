/**
 * Standard operational exception handler mapping status codes and messages
 */
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true; // Demarcates developer exceptions from operational ones

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
