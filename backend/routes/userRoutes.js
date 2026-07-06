const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifyToken');
const { updateProfile } = require('../controllers/userController');

// PUT route for updating the user profile
router.put('/profile', verifyToken, updateProfile);

module.exports = router;
