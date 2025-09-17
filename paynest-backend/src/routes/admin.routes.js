const router = require('express').Router();
const auth = require('../middlewares/authMiddleware');
const roleCheck = require('../middlewares/roleCheck');
const adminCtrl = require('../controllers/admin.controller');

router.post('/tax-rules', auth(['admin','hr']), roleCheck(['admin','hr']), adminCtrl.createTaxRule);
router.get('/tax-rules', auth(['admin','hr']), roleCheck(['admin','hr']), adminCtrl.listTaxRules);
router.post('/payroll/run', auth(['admin','hr']), roleCheck(['admin','hr']), adminCtrl.runPayroll);
router.get('/payroll/:id/audit', auth(['admin','hr']), roleCheck(['admin','hr']), adminCtrl.getPayrollAudit);
// ...existing code...
router.put('/users/:id/role', auth(['admin']), roleCheck(['admin']), async (req, res) => {
  // Role update logic here
});
// ...existing code...
module.exports = router;
