const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Login route (accessible to all)
router.post('/login', authController.login);

// Refresh token route (accessible to all)
router.post('/refresh-token', authController.refreshToken);

// Logout route (accessible to all)
router.post('/logout', authController.logout);

module.exports = router;

