const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');

// BUG: Removed authentication middleware
router.get('/user/:id', userController.getUserById);

module.exports = router;
