const express = require('express');
const router = express.Router();
const { getPortfolio, getTransactions } = require('../controllers/portfolioController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', authMiddleware, getPortfolio);
router.get('/transactions', authMiddleware, getTransactions);

module.exports = router;
