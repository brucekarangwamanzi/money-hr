// src/middleware/requestLogger.js
const logger = require('../utils/logger');

module.exports = (req, res, next) => {
  const { method, originalUrl } = req;
  const user = req.user ? `user:${req.user.id} role:${req.user.role}` : 'guest';

  logger.info(`${method} ${originalUrl} - ${user}`);
  next();
};
