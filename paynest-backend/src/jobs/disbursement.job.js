// src/jobs/disbursement.job.js
const { disbursementQueue } = require('./queue');
const paymentsService = require('../services/payments.service');
const logger = require('../utils/logger');

disbursementQueue.process(async (job, done) => {
  try {
    const { payrollId } = job.data;

    logger.info(`Starting disbursement for payroll ID: ${payrollId}`);

    await paymentsService.disbursePayroll(payrollId);

    logger.info(`✅ Disbursement completed for payroll ID: ${payrollId}`);
    done();
  } catch (error) {
    logger.error('❌ Disbursement job failed:', error);
    done(error);
  }
});
