const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');

// BUG: No authentication middleware
router.get('/user/:id', userController.getUserById);
router.get('/users', userController.getAllUsers);

module.exports = router;
