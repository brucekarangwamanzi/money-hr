// src/seeders/202309050003-create-payroll-samples.js
const { Payroll, Employee } = require('../models');

module.exports = async () => {
  const alice = await Employee.findOne({ where: { email: 'alice@company.com' } });
  const bob = await Employee.findOne({ where: { email: 'bob@company.com' } });

  if (alice) {
    await Payroll.findOrCreate({
      where: { employeeId: alice.id, month: '2025-08' },
      defaults: { salary: 1000, status: 'Paid' }
    });
  }

  if (bob) {
    await Payroll.findOrCreate({
      where: { employeeId: bob.id, month: '2025-08' },
      defaults: { salary: 900, status: 'Pending' }
    });
  }
};