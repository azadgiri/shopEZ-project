const TransactionTable = ({ transactions = [] }) => {
  if (transactions.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
        <p>No transactions yet.</p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-dark-custom">
        <thead>
          <tr>
            <th>Date</th>
            <th>Symbol</th>
            <th>Type</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t, i) => (
            <tr key={t._id || i}>
              <td style={{ color: 'var(--text-secondary)' }}>
                {new Date(t.timestamp).toLocaleDateString('en-US', {
                  month: 'short', day: 'numeric', year: 'numeric',
                  hour: '2-digit', minute: '2-digit'
                })}
              </td>
              <td><strong style={{ color: 'var(--accent-secondary)' }}>{t.stockSymbol}</strong></td>
              <td>
                <span className={t.type === 'BUY' ? 'badge-buy' : 'badge-sell'}>
                  {t.type}
                </span>
              </td>
              <td>{t.quantity}</td>
              <td>${Number(t.price).toFixed(2)}</td>
              <td style={{ fontWeight: 600 }}>${Number(t.totalAmount).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
