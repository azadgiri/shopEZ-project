const Portfolio = require('../models/Portfolio');
const Transaction = require('../models/Transaction');
const Stock = require('../models/Stock');

// GET /api/portfolio
const getPortfolio = async (req, res, next) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user._id });
    if (!portfolio || portfolio.stocks.length === 0) {
      return res.json({ stocks: [], totalValue: 0 });
    }

    // Enrich with current prices
    const enrichedStocks = [];
    let totalValue = 0;

    for (const holding of portfolio.stocks) {
      const stock = await Stock.findOne({ symbol: holding.symbol });
      const currentPrice = stock ? stock.price : holding.averagePrice;
      const currentValue = currentPrice * holding.quantity;
      const investedValue = holding.averagePrice * holding.quantity;
      const profitLoss = currentValue - investedValue;

      enrichedStocks.push({
        symbol: holding.symbol,
        companyName: stock ? stock.companyName : holding.symbol,
        quantity: holding.quantity,
        averagePrice: holding.averagePrice,
        currentPrice,
        currentValue,
        investedValue,
        profitLoss,
        profitLossPercent: ((profitLoss / investedValue) * 100).toFixed(2)
      });

      totalValue += currentValue;
    }

    res.json({ stocks: enrichedStocks, totalValue });
  } catch (error) {
    next(error);
  }
};

// GET /api/transactions
const getTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.find({ userId: req.user._id })
      .sort({ timestamp: -1 })
      .limit(100);
    res.json(transactions);
  } catch (error) {
    next(error);
  }
};

module.exports = { getPortfolio, getTransactions };
