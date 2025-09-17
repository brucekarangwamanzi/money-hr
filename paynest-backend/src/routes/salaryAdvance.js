const express = require('express');
const router = express.Router();
const salaryAdvanceController = require('../controllers/salaryAdvance');
const auth = require('../middlewares/authMiddleware');

// Employee: request a salary advance (self only)
router.post(
  '/',
  auth(['employee', 'hr', 'admin']),
  salaryAdvanceController.createAdvance
);
// ...existing code...
router.get('/limits/:employeeId', auth(['employee', 'hr', 'admin']), async (req, res) => { /* Advance limits */ });
// ...existing code...

// Get advances: Employee sees own, HR/Admin see all
router.get(
  '/',
  auth(['employee', 'hr', 'admin']),
  salaryAdvanceController.getAdvances
);

// Employee: view own requests, HR/Admin: view all
router.get(
  '/:id/audit',
  auth(['hr', 'admin']),
  salaryAdvanceController.getAdvanceAudits
);

// HR/Admin can update status (approve/reject)
router.put(
  '/:id',
  auth(['hr', 'admin']),
  salaryAdvanceController.updateAdvance
);

// Admin only can delete
router.delete(
  '/:id',
  auth(['admin']),
  salaryAdvanceController.deleteAdvance
);

module.exports = router;
