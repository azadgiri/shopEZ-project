const User = require('../models/User');
const Transaction = require('../models/Transaction');

// GET /api/admin/users
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    next(error);
  }
};

// GET /api/admin/transactions
const getAllTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.find()
      .populate('userId', 'name email')
      .sort({ timestamp: -1 })
      .limit(200);
    res.json(transactions);
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllUsers, getAllTransactions };
