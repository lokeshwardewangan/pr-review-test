const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { validateLogin, validateRegistration } = require('../middleware/validation.middleware');

router.post('/login', validateLogin, authController.login);
router.post('/register', validateRegistration, authController.register);

module.exports = router;
