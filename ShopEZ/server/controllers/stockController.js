const Stock = require('../models/Stock');

// GET /api/stocks
const getAllStocks = async (req, res, next) => {
  try {
    const stocks = await Stock.find().select('-historicalPrices');
    res.json(stocks);
  } catch (error) {
    next(error);
  }
};

// GET /api/stocks/:symbol
const getStockBySymbol = async (req, res, next) => {
  try {
    const stock = await Stock.findOne({ symbol: req.params.symbol.toUpperCase() });
    if (!stock) {
      return res.status(404).json({ message: 'Stock not found.' });
    }
    res.json(stock);
  } catch (error) {
    next(error);
  }
};

// POST /api/stocks (Admin only)
const createStock = async (req, res, next) => {
  try {
    const { symbol, companyName, price, dailyHigh, dailyLow, volume } = req.body;

    if (!symbol || !companyName || !price) {
      return res.status(400).json({ message: 'Symbol, company name, and price are required.' });
    }

    const existingStock = await Stock.findOne({ symbol: symbol.toUpperCase() });
    if (existingStock) {
      return res.status(400).json({ message: 'Stock with this symbol already exists.' });
    }

    const stock = await Stock.create({
      symbol: symbol.toUpperCase(),
      companyName,
      price,
      dailyHigh: dailyHigh || price,
      dailyLow: dailyLow || price,
      volume: volume || Math.floor(Math.random() * 10000000),
      historicalPrices: [{ price, timestamp: new Date() }]
    });

    res.status(201).json(stock);
  } catch (error) {
    next(error);
  }
};

// PUT /api/stocks/:id (Admin only)
const updateStock = async (req, res, next) => {
  try {
    const stock = await Stock.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true, runValidators: true }
    );

    if (!stock) {
      return res.status(404).json({ message: 'Stock not found.' });
    }

    res.json(stock);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/stocks/:id (Admin only)
const deleteStock = async (req, res, next) => {
  try {
    const stock = await Stock.findByIdAndDelete(req.params.id);
    if (!stock) {
      return res.status(404).json({ message: 'Stock not found.' });
    }
    res.json({ message: 'Stock deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllStocks, getStockBySymbol, createStock, updateStock, deleteStock };
