const express = require('express');
const { register, login, getUsers, getProfile } = require('../controllers/authController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/users', authMiddleware, adminMiddleware, getUsers);
router.get('/profile', authMiddleware, getProfile);

module.exports = router;
