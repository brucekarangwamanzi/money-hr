const jwt = require('jsonwebtoken');
const config = require('../config/config');
const { verifyToken } = require('../utils/token');
const { error } = require('../utils/response');

const authMiddleware = (roles = []) => {
  return (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: 'Missing token' });

    const token = authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Token format invalid' });

    try {
      const decoded = jwt.verify(token, config.jwtSecret);
      req.user = decoded;

      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({ message: 'Access denied' });
      }

      next();
    } catch (err) {
      return res.status(401).json({ message: 'Invalid token' });
    }
  };
};

module.exports = authMiddleware;
