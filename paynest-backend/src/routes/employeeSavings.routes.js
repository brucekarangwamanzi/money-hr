// src/routes/employeeSavings.routes.js
const express = require('express');
const router = express.Router();
const {
  createSavings,
  getAllSavings,
  getSavingsByEmployee,
  withdrawSavings
} = require('../controllers/employeeSavings.controller');

const auth = require('../middlewares/authMiddleware');
const roleCheck = require('../middlewares/roleCheck');

// HR/Admin can create savings, employees can only view their own
router.post('/', auth, roleCheck(['HR']), createSavings);
router.get('/', auth, roleCheck(['HR']), getAllSavings);
router.get('/:employeeId', auth, getSavingsByEmployee);
router.put('/withdraw/:id', auth, roleCheck(['HR']), withdrawSavings);

module.exports = router;
