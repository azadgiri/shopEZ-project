import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { FiArrowLeft, FiTrendingUp, FiTrendingDown } from 'react-icons/fi';
import api from '../services/api';
import StockChart from '../components/StockChart';
import TradeForm from '../components/TradeForm';
import { useAuth } from '../context/AuthContext';

const StockDetail = () => {
  const { symbol } = useParams();
  const { user } = useAuth();
  const [stock, setStock] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadStock = useCallback(async () => {
    try {
      const res = await api.get(`/stocks/${symbol}`);
      setStock(res.data);
    } catch { }
    setLoading(false);
  }, [symbol]);

  useEffect(() => {
    loadStock();
    const interval = setInterval(loadStock, 10000);
    return () => clearInterval(interval);
  }, [loadStock]);

  if (loading) {
    return (
      <Container style={{ paddingTop: '6rem' }}>
        <div className="loading-container"><div className="spinner-custom"></div></div>
      </Container>
    );
  }

  if (!stock) {
    return (
      <Container style={{ paddingTop: '6rem', textAlign: 'center' }}>
        <h3>Stock not found</h3>
        <Link to="/market" className="btn btn-outline-custom mt-3">← Back to Market</Link>
      </Container>
    );
  }

  const priceChange = stock.dailyHigh && stock.dailyLow
    ? ((stock.price - stock.dailyLow) / stock.dailyLow * 100).toFixed(2)
    : '0.00';
  const isPositive = parseFloat(priceChange) >= 0;

  return (
    <Container style={{ paddingTop: '5rem' }}>
      <div className="page-header">
        <Link to="/market" style={{ color: 'var(--accent-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>
          <FiArrowLeft /> Back to Market
        </Link>
      </div>

      <Row className="g-4">
        {/* Left: Stock Info + Chart */}
        <Col lg={8}>
          <div className="glass-card mb-4 fade-in-up">
            <div className="d-flex justify-content-between align-items-start mb-3">
              <div>
                <h1 style={{ fontWeight: 800, fontSize: '2rem', color: 'var(--accent-secondary)' }}>
                  {stock.symbol}
                </h1>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>{stock.companyName}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '2.2rem', fontWeight: 700 }}>
                  ${Number(stock.price).toFixed(2)}
                </div>
                <span className={`price-change ${isPositive ? 'price-up' : 'price-down'}`}>
                  {isPositive ? <FiTrendingUp /> : <FiTrendingDown />}
                  {' '}{isPositive ? '+' : ''}{priceChange}%
                </span>
              </div>
            </div>

            <Row className="g-3 mb-4">
              {[
                { label: 'Daily High', value: `$${Number(stock.dailyHigh).toFixed(2)}`, color: 'var(--success)' },
                { label: 'Daily Low', value: `$${Number(stock.dailyLow).toFixed(2)}`, color: 'var(--danger)' },
                { label: 'Volume', value: `${(stock.volume / 1e6).toFixed(1)}M`, color: 'var(--accent-secondary)' }
              ].map((s, i) => (
                <Col xs={4} key={i}>
                  <div style={{ background: 'var(--bg-secondary)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{s.label}</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 600, color: s.color }}>{s.value}</div>
                  </div>
                </Col>
              ))}
            </Row>

            <StockChart historicalPrices={stock.historicalPrices} symbol={stock.symbol} />
          </div>
        </Col>

        {/* Right: Trade Form */}
        <Col lg={4}>
          <div className="fade-in-up fade-in-up-delay-1">
            {user ? (
              <TradeForm stock={stock} onTradeComplete={loadStock} />
            ) : (
              <div className="trade-panel text-center">
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  Sign in to start trading
                </p>
                <Link to="/login" className="btn btn-primary-gradient">Sign In</Link>
              </div>
            )}
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default StockDetail;
