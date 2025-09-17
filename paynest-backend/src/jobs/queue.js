// src/jobs/queue.js
const Queue = require('bull');
require('dotenv').config();

const REDIS_URL = process.env.REDIS_URL || 'redis://127.0.0.1:6379';

// Queues
const payrollQueue = new Queue('payrollQueue', REDIS_URL);
const disbursementQueue = new Queue('disbursementQueue', REDIS_URL);
const notificationQueue = new Queue('notificationQueue', REDIS_URL);

module.exports = {
  payrollQueue,
  disbursementQueue,
  notificationQueue,
};
