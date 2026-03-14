import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

const PortfolioTable = ({ stocks = [] }) => {
  if (stocks.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
        <FiTrendingUp size={40} style={{ marginBottom: '1rem', opacity: 0.3 }} />
        <p>No stocks in your portfolio yet.</p>
        <p style={{ fontSize: '0.9rem' }}>Start trading to build your portfolio!</p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-dark-custom">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Company</th>
            <th>Qty</th>
            <th>Avg Price</th>
            <th>Current Price</th>
            <th>Invested</th>
            <th>Current Value</th>
            <th>P/L</th>
          </tr>
        </thead>
        <tbody>
          {stocks.map((s, i) => {
            const isPositive = s.profitLoss >= 0;
            return (
              <tr key={i}>
                <td><strong style={{ color: 'var(--accent-secondary)' }}>{s.symbol}</strong></td>
                <td style={{ color: 'var(--text-secondary)' }}>{s.companyName}</td>
                <td>{s.quantity}</td>
                <td>${Number(s.averagePrice).toFixed(2)}</td>
                <td>${Number(s.currentPrice).toFixed(2)}</td>
                <td>${Number(s.investedValue).toFixed(2)}</td>
                <td style={{ fontWeight: 600 }}>${Number(s.currentValue).toFixed(2)}</td>
                <td>
                  <span className={isPositive ? 'price-up' : 'price-down'}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    {isPositive ? <FiTrendingUp /> : <FiTrendingDown />}
                    ${Math.abs(s.profitLoss).toFixed(2)} ({s.profitLossPercent}%)
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default PortfolioTable;
