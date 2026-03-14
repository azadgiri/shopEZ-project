const express = require('express');
const router = express.Router();
const { getAllUsers, getAllTransactions } = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

router.get('/users', authMiddleware, adminMiddleware, getAllUsers);
router.get('/transactions', authMiddleware, adminMiddleware, getAllTransactions);

module.exports = router;
