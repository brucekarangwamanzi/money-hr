// src/seeders/202309050004-create-sample-savings.js
const { Employee, EmployeeSavings } = require('../models');

module.exports = async () => {
  const alice = await Employee.findOne({ where: { email: 'alice@company.com' } });
  if (alice) {
    await EmployeeSavings.findOrCreate({
      where: { employeeId: alice.id, month: '2025-08' },
      defaults: { amount: 200, status: 'Active' },
    });
  }
};
