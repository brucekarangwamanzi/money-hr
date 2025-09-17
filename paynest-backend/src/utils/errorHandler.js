// src/utils/errorHandler.js
const logger = require('./logger');

function errorHandler(err, req, res, next) {
  logger.error('Unhandled error', err);

  res.status(err.status || 500).json({
    status: 'error',
    message: err.message || 'Internal Server Error',
  });
}

module.exports = errorHandler;
