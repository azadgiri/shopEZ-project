const User = require('../models/User');
const Stock = require('../models/Stock');
const Portfolio = require('../models/Portfolio');
const Transaction = require('../models/Transaction');

// POST /api/trade/buy
const buyStock = async (req, res, next) => {
  try {
    const { symbol, quantity } = req.body;
    const userId = req.user._id;

    if (!symbol || !quantity || quantity < 1) {
      return res.status(400).json({ message: 'Valid stock symbol and quantity (≥1) are required.' });
    }

    const qty = parseInt(quantity);

    // Find the stock
    const stock = await Stock.findOne({ symbol: symbol.toUpperCase() });
    if (!stock) {
      return res.status(404).json({ message: 'Stock not found.' });
    }

    const totalCost = stock.price * qty;

    // Check user balance
    const user = await User.findById(userId);
    if (user.virtualBalance < totalCost) {
      return res.status(400).json({
        message: `Insufficient balance. You need $${totalCost.toFixed(2)} but have $${user.virtualBalance.toFixed(2)}.`
      });
    }

    // Deduct balance
    user.virtualBalance -= totalCost;
    await user.save();

    // Update portfolio
    let portfolio = await Portfolio.findOne({ userId });
    if (!portfolio) {
      portfolio = await Portfolio.create({ userId, stocks: [] });
    }

    const existingStockIndex = portfolio.stocks.findIndex(
      s => s.symbol === symbol.toUpperCase()
    );

    if (existingStockIndex >= 0) {
      const existing = portfolio.stocks[existingStockIndex];
      const totalQty = existing.quantity + qty;
      const totalValue = (existing.averagePrice * existing.quantity) + (stock.price * qty);
      existing.quantity = totalQty;
      existing.averagePrice = totalValue / totalQty;
    } else {
      portfolio.stocks.push({
        symbol: symbol.toUpperCase(),
        quantity: qty,
        averagePrice: stock.price
      });
    }

    await portfolio.save();

    // Create transaction
    const transaction = await Transaction.create({
      userId,
      stockSymbol: symbol.toUpperCase(),
      type: 'BUY',
      quantity: qty,
      price: stock.price,
      totalAmount: totalCost
    });

    res.status(201).json({
      message: `Successfully bought ${qty} shares of ${symbol.toUpperCase()} for $${totalCost.toFixed(2)}.`,
      transaction,
      newBalance: user.virtualBalance
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/trade/sell
const sellStock = async (req, res, next) => {
  try {
    const { symbol, quantity } = req.body;
    const userId = req.user._id;

    if (!symbol || !quantity || quantity < 1) {
      return res.status(400).json({ message: 'Valid stock symbol and quantity (≥1) are required.' });
    }

    const qty = parseInt(quantity);

    // Find the stock
    const stock = await Stock.findOne({ symbol: symbol.toUpperCase() });
    if (!stock) {
      return res.status(404).json({ message: 'Stock not found.' });
    }

    // Check portfolio
    const portfolio = await Portfolio.findOne({ userId });
    if (!portfolio) {
      return res.status(400).json({ message: 'You have no stocks to sell.' });
    }

    const existingStockIndex = portfolio.stocks.findIndex(
      s => s.symbol === symbol.toUpperCase()
    );

    if (existingStockIndex < 0) {
      return res.status(400).json({ message: `You don't own any shares of ${symbol.toUpperCase()}.` });
    }

    const existing = portfolio.stocks[existingStockIndex];
    if (existing.quantity < qty) {
      return res.status(400).json({
        message: `Insufficient shares. You own ${existing.quantity} shares of ${symbol.toUpperCase()}.`
      });
    }

    const totalRevenue = stock.price * qty;

    // Update portfolio
    existing.quantity -= qty;
    if (existing.quantity === 0) {
      portfolio.stocks.splice(existingStockIndex, 1);
    }
    await portfolio.save();

    // Credit user balance
    const user = await User.findById(userId);
    user.virtualBalance += totalRevenue;
    await user.save();

    // Create transaction
    const transaction = await Transaction.create({
      userId,
      stockSymbol: symbol.toUpperCase(),
      type: 'SELL',
      quantity: qty,
      price: stock.price,
      totalAmount: totalRevenue
    });

    res.status(201).json({
      message: `Successfully sold ${qty} shares of ${symbol.toUpperCase()} for $${totalRevenue.toFixed(2)}.`,
      transaction,
      newBalance: user.virtualBalance
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { buyStock, sellStock };
