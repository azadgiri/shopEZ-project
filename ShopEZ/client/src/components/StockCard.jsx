import { useNavigate } from 'react-router-dom';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

const StockCard = ({ stock }) => {
  const navigate = useNavigate();

  const priceChange = stock.dailyHigh && stock.dailyLow
    ? ((stock.price - stock.dailyLow) / stock.dailyLow * 100).toFixed(2)
    : (Math.random() * 4 - 2).toFixed(2);

  const isPositive = parseFloat(priceChange) >= 0;

  return (
    <div
      className="glass-card stock-card fade-in-up"
      onClick={() => navigate(`/stock/${stock.symbol}`)}
      id={`stock-card-${stock.symbol}`}
    >
      <div className="d-flex justify-content-between align-items-start mb-2">
        <div>
          <div className="stock-symbol">{stock.symbol}</div>
          <div className="stock-company">{stock.companyName}</div>
        </div>
        <span className={`price-change ${isPositive ? 'price-up' : 'price-down'}`}>
          {isPositive ? <FiTrendingUp /> : <FiTrendingDown />}
          {' '}{isPositive ? '+' : ''}{priceChange}%
        </span>
      </div>
      <div className="d-flex justify-content-between align-items-end">
        <div className="stock-price">
          ${Number(stock.price).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Vol: {(stock.volume / 1000000).toFixed(1)}M
        </div>
      </div>
    </div>
  );
};

export default StockCard;
