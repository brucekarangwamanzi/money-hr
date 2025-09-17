// src/jobs/notification.job.js
const { notificationQueue } = require('./queue');
const logger = require('../utils/logger');

// Simulate email/SMS service
const notificationService = {
  send: async ({ to, subject, message }) => {
    logger.info(`📧 Sending to ${to} | ${subject}`);
    return true;
  }
};

notificationQueue.process(async (job, done) => {
  try {
    const { to, subject, message } = job.data;

    await notificationService.send({ to, subject, message });

    logger.info(`✅ Notification sent to ${to}`);
    done();
  } catch (error) {
    logger.error('❌ Notification job failed:', error);
    done(error);
  }
});