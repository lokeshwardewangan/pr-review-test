const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

router.post('/login', authController.login);
router.post('/register', authController.register);
// BUG: Admin route with no authentication or authorization
router.get('/admin/dashboard', authController.getAdminDashboard);

module.exports = router;
