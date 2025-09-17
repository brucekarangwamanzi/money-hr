// src/controllers/admin.controller.js
const { TaxRule, PayrollAudit } = require('../models');
const payrollEngine = require('../services/payroll.engine');
const { payrollQueue } = require('../jobs/queue'); // if you use Bull

exports.createTaxRule = async (req, res) => {
  try {
    const taxRule = await TaxRule.create(req.body);
    res.status(201).json(taxRule);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.listTaxRules = async (req, res) => {
  try {
    const taxRules = await TaxRule.findAll();
    res.json(taxRules);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.runPayroll = async (req, res) => {
  const { period } = req.body;
  if (!period) return res.status(400).json({ message: 'period required' });

  // Option A: enqueue
  await payrollQueue.add({ period });
  return res.json({ message: 'Payroll run queued' });

  // Option B: run directly (blocking)
  // const result = await payrollEngine.runForPeriod(period);
  // return res.json({ message: 'Payroll generated', count: result.length });
};

exports.getPayrollAudit = async (req, res) => {
  try {
    const { id } = req.params;
    const audits = await PayrollAudit.findAll({ where: { payrollId: id } });
    res.json(audits);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
