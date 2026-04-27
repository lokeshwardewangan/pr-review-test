const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.get('/user/:id', authenticate, userController.getUserById);

module.exports = router;
