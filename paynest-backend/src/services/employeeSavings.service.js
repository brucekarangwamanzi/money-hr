// src/services/employeeSavings.service.js
const EmployeeSavings = require('../models/employeeSavings');

class EmployeeSavingsService {
  async createSavings(data) {
    return await EmployeeSavings.create(data);
  }
  async getAllSavings() {
    return await EmployeeSavings.findAll({ include: 'Employee' });
  }
  async getSavingsByEmployee(employeeId) {
    return await EmployeeSavings.findAll({ where: { employeeId } });
  }
  async withdrawSavings(id) {
    const saving = await EmployeeSavings.findByPk(id);
    if (!saving) throw new Error('Savings record not found');
    saving.status = 'Withdrawn';
    await saving.save();
    return saving;
  }
}

module.exports = new EmployeeSavingsService();
