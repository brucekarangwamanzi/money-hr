const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');

/* Create payroll */
router.post('/', auth(['hr']), async (req, res) => {
    // ...existing code...
});

/* View payroll */
router.get('/:employeeId', auth(), async (req, res) => {
    // ...existing code...
});

/* Download payslip */
router.get('/:employeeId/payslip', auth(), async (req, res) => {
    // ...existing code...
});

module.exports = router;
