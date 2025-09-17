// src/jobs/payroll.job.js
const { payrollQueue } = require('./queue');
const payrollService = require('../services/payroll.service');
const pdfService = require('../services/pdf.service');
const logger = require('../utils/logger');

payrollQueue.process(async (job, done) => {
  try {
    const { period } = job.data;

    logger.info(`Processing payroll for ${period}`);

    // Generate payroll
    const payroll = await payrollService.runPayroll(period);

    // Generate payslips as PDFs
    for (const payslip of payroll.payslips) {
      await pdfService.generatePayslip(payslip);
    }

    logger.info(`✅ Payroll for ${period} completed`);
    done();
  } catch (error) {
    logger.error('❌ Payroll job failed:', error);
    done(error);
  }
});
