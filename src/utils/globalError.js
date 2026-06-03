import { errorResponse } from '../utils/apiResponse.js';

const errorHandler = (err, req, res, next) => {

  console.error("Error:", err);

  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';
  let field = null;
  let details = null;

  // Mongoose Validation Error
  if (err.name === 'ValidationError') {
    message = 'Validation failed';
    details = Object.values(err.errors).map((e) => e.message);
    statusCode = 400;
  }

  // Duplicate Key Error
  if (err.code === 11000) {
    const duplicateField = Object.keys(err.keyValue)[0];
    field = duplicateField;
    message = `${duplicateField} already exists`;
    statusCode = 400;
  }

  // Invalid JWT
  if (err.name === 'JsonWebTokenError') {
    message = 'Invalid token';
    statusCode = 401;
  }

  // Expired JWT
  if (err.name === 'TokenExpiredError') {
    message = 'Token expired';
    statusCode = 401;
  }

  // Invalid ObjectId
  if (err.name === 'CastError') {
    message = `Invalid ${err.path}: ${err.value}`;
    statusCode = 400;
  }

  return errorResponse(res, statusCode, message, details, field);
};

export default errorHandler;
