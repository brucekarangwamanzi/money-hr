const express = require('express');
const router = express.Router();
const controller = require('../controllers/employeeController');
const auth = require('../middlewares/authMiddleware');
const roleCheck = require("../middlewares/roleCheck");

// Department routes
router.post('/departments', auth(), roleCheck(['admin', 'hr']), controller.createDepartment);

// Employee onboarding
router.post('/onboard', auth(), roleCheck(['admin', 'hr']), controller.onboardEmployee);

// TODO: Implement these functions in employeeController
const { getEmployees, createEmployee, updateEmployee, deleteEmployee } = require('../controllers/employeeController');

// Only HR can manage employees
router.get("/", auth(), roleCheck(["hr", "HR"]), getEmployees);
router.post("/", auth(), roleCheck(["hr", "HR"]), createEmployee);
router.put("/:id", auth(), roleCheck(["hr", "HR"]), updateEmployee);
router.delete("/:id", auth(), roleCheck(["hr", "HR"]), deleteEmployee);
// // ...existing code...
// router.get('/', auth(), roleCheck(['hr']), async (req, res) => { /* List employees */ });
// router.put('/:id', auth(), roleCheck(['hr']), async (req, res) => { /* Edit employee */ });
// router.put('/:id/deactivate', auth(), roleCheck(['hr']), async (req, res) => { /* Deactivate employee */ });
// // ...existing code...

module.exports = router;
