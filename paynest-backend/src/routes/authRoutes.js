const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const auth = require('../middlewares/authMiddleware');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get("/me", auth(), authController.me);
// ...existing code...
router.put('/me', auth(), async (req, res) => {
  // Update user profile logic here
});
// ...existing code...
router.put('/change-password', auth(), async (req, res) => {
  // Password change logic here
});
// ...existing code...


module.exports = router;
