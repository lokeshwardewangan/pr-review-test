const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');

// BUG: All routes unprotected
router.get('/user/:id', userController.getUserById);
router.get('/users', userController.getAllUsers);
router.delete('/user/:id', userController.deleteUser);

module.exports = router;
