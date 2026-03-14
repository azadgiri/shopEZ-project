const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const Stock = require('../models/Stock');
const User = require('../models/User');
const Portfolio = require('../models/Portfolio');

const sampleStocks = [
  { symbol: 'AAPL', companyName: 'Apple Inc.', price: 178.50, dailyHigh: 180.20, dailyLow: 176.80, volume: 52340000 },
  { symbol: 'GOOGL', companyName: 'Alphabet Inc.', price: 141.80, dailyHigh: 143.50, dailyLow: 140.10, volume: 23450000 },
  { symbol: 'TSLA', companyName: 'Tesla Inc.', price: 245.30, dailyHigh: 250.00, dailyLow: 242.10, volume: 98760000 },
  { symbol: 'MSFT', companyName: 'Microsoft Corp.', price: 378.90, dailyHigh: 381.20, dailyLow: 375.50, volume: 18900000 },
  { symbol: 'AMZN', companyName: 'Amazon.com Inc.', price: 185.60, dailyHigh: 187.80, dailyLow: 183.20, volume: 45670000 },
  { symbol: 'META', companyName: 'Meta Platforms Inc.', price: 505.75, dailyHigh: 510.00, dailyLow: 500.30, volume: 15230000 },
  { symbol: 'NVDA', companyName: 'NVIDIA Corp.', price: 875.40, dailyHigh: 890.00, dailyLow: 860.20, volume: 42100000 },
  { symbol: 'JPM', companyName: 'JPMorgan Chase & Co.', price: 198.30, dailyHigh: 200.10, dailyLow: 196.50, volume: 8540000 },
  { symbol: 'V', companyName: 'Visa Inc.', price: 279.50, dailyHigh: 281.80, dailyLow: 277.60, volume: 6780000 },
  { symbol: 'JNJ', companyName: 'Johnson & Johnson', price: 156.20, dailyHigh: 157.90, dailyLow: 154.80, volume: 5430000 },
  { symbol: 'WMT', companyName: 'Walmart Inc.', price: 165.80, dailyHigh: 167.20, dailyLow: 164.30, volume: 7650000 },
  { symbol: 'DIS', companyName: 'The Walt Disney Co.', price: 112.40, dailyHigh: 114.00, dailyLow: 110.80, volume: 9870000 }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Stock.deleteMany({});
    console.log('🗑️  Cleared existing stocks');

    // Generate historical prices for each stock
    const stocksWithHistory = sampleStocks.map(stock => {
      const historicalPrices = [];
      let p = stock.price;
      for (let i = 30; i >= 0; i--) {
        const change = p * (Math.random() * 0.04 - 0.02);
        p = Math.max(1, p + change);
        historicalPrices.push({
          price: parseFloat(p.toFixed(2)),
          timestamp: new Date(Date.now() - i * 24 * 60 * 60 * 1000)
        });
      }
      return { ...stock, historicalPrices };
    });

    await Stock.insertMany(stocksWithHistory);
    console.log(`📈 Seeded ${stocksWithHistory.length} stocks with historical data`);

    // Create admin user if not exists
    const adminExists = await User.findOne({ email: 'admin@shopez.com' });
    if (!adminExists) {
      const admin = await User.create({
        name: 'Admin',
        email: 'admin@shopez.com',
        password: 'admin123',
        role: 'ADMIN',
        virtualBalance: 1000000
      });
      await Portfolio.create({ userId: admin._id, stocks: [] });
      console.log('👤 Admin user created (admin@shopez.com / admin123)');
    } else {
      console.log('👤 Admin user already exists');
    }

    console.log('\n✅ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
