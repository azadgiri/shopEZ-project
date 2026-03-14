import { useState } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const TradeForm = ({ stock, onTradeComplete }) => {
  const [tradeType, setTradeType] = useState('BUY');
  const [quantity, setQuantity] = useState('');
  const [loading, setLoading] = useState(false);
  const { user, refreshUser } = useAuth();

  const totalCost = quantity ? (parseFloat(quantity) * stock.price).toFixed(2) : '0.00';

  const handleTrade = async (e) => {
    e.preventDefault();
    if (!quantity || parseInt(quantity) < 1) {
      toast.error('Please enter a valid quantity');
      return;
    }

    setLoading(true);
    try {
      const endpoint = tradeType === 'BUY' ? '/trade/buy' : '/trade/sell';
      const res = await api.post(endpoint, {
        symbol: stock.symbol,
        quantity: parseInt(quantity)
      });
      toast.success(res.data.message);
      setQuantity('');
      await refreshUser();
      if (onTradeComplete) onTradeComplete();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Trade failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="trade-panel">
      <div className="d-flex gap-2 mb-3">
        <button
          type="button"
          className={`trade-tab flex-fill ${tradeType === 'BUY' ? 'active-buy' : ''}`}
          onClick={() => setTradeType('BUY')}
          id="trade-tab-buy"
        >
          Buy
        </button>
        <button
          type="button"
          className={`trade-tab flex-fill ${tradeType === 'SELL' ? 'active-sell' : ''}`}
          onClick={() => setTradeType('SELL')}
          id="trade-tab-sell"
        >
          Sell
        </button>
      </div>

      <form onSubmit={handleTrade}>
        <div className="mb-3">
          <label className="form-label-custom">Price per share</label>
          <div style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            ${Number(stock.price).toFixed(2)}
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label-custom" htmlFor="trade-quantity">Quantity</label>
          <input
            type="number"
            className="form-control form-control-dark"
            id="trade-quantity"
            placeholder="Enter number of shares"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            min="1"
          />
        </div>

        <div className="mb-3 d-flex justify-content-between align-items-center"
          style={{ background: 'var(--bg-secondary)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total</span>
          <span style={{ fontSize: '1.1rem', fontWeight: 700 }}>${totalCost}</span>
        </div>

        {user && (
          <div className="mb-3" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Available: ${Number(user.virtualBalance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
        )}

        <button
          type="submit"
          className={`btn w-100 ${tradeType === 'BUY' ? 'btn-success-custom' : 'btn-danger-custom'}`}
          disabled={loading || !quantity}
          id="trade-submit-btn"
        >
          {loading ? 'Processing...' : `${tradeType} ${stock.symbol}`}
        </button>
      </form>
    </div>
  );
};

export default TradeForm;
