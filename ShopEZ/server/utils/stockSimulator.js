const Stock = require('../models/Stock');

const simulateStockPrices = () => {
  setInterval(async () => {
    try {
      const stocks = await Stock.find();

      for (const stock of stocks) {
        const changePercent = (Math.random() * 4 - 2) / 100; // -2% to +2%
        const priceChange = stock.price * changePercent;
        const newPrice = parseFloat(Math.max(0.01, stock.price + priceChange).toFixed(2));

        // Update daily high/low
        const dailyHigh = Math.max(stock.dailyHigh, newPrice);
        const dailyLow = stock.dailyLow === 0 ? newPrice : Math.min(stock.dailyLow, newPrice);

        // Push to historical prices (keep last 100)
        const historicalUpdate = {
          $push: {
            historicalPrices: {
              $each: [{ price: newPrice, timestamp: new Date() }],
              $slice: -100
            }
          },
          $set: {
            price: newPrice,
            dailyHigh,
            dailyLow,
            volume: stock.volume + Math.floor(Math.random() * 100000)
          }
        };

        await Stock.findByIdAndUpdate(stock._id, historicalUpdate);
      }
    } catch (error) {
      console.error('Stock simulation error:', error.message);
    }
  }, 10000); // Every 10 seconds

  console.log('📊 Stock price simulator started (updating every 10s)');
};

module.exports = simulateStockPrices;
