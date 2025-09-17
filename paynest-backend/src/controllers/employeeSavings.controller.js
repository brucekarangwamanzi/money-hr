// src/controllers/employeeSavings.controller.js
const employeeSavingsService = require('../services/employeeSavings.service');

exports.createSavings = async (req, res) => {
  try {
    const saving = await employeeSavingsService.createSavings(req.body);
    res.status(201).json(saving);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAllSavings = async (req, res) => {
  try {
    const savings = await employeeSavingsService.getAllSavings();
    res.json(savings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSavingsByEmployee = async (req, res) => {
  try {
    const { employeeId } = req.params;
    const savings = await employeeSavingsService.getSavingsByEmployee(employeeId);
    res.json(savings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.withdrawSavings = async (req, res) => {
  try {
    const { id } = req.params;
    const saving = await employeeSavingsService.withdrawSavings(id);
    res.json(saving);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
