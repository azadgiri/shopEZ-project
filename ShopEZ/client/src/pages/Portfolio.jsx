import { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FiDollarSign, FiBriefcase, FiTrendingUp, FiTrendingDown } from 'react-icons/fi';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import PortfolioTable from '../components/PortfolioTable';

const Portfolio = () => {
  const { user, refreshUser } = useAuth();
  const [portfolio, setPortfolio] = useState({ stocks: [], totalValue: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPortfolio = async () => {
      try {
        const res = await api.get('/portfolio');
        setPortfolio(res.data);
        await refreshUser();
      } catch { }
      setLoading(false);
    };
    loadPortfolio();
  }, []);

  const totalInvested = portfolio.stocks.reduce((sum, s) => sum + s.investedValue, 0);
  const totalPL = portfolio.stocks.reduce((sum, s) => sum + s.profitLoss, 0);
  const plPercent = totalInvested > 0 ? ((totalPL / totalInvested) * 100).toFixed(2) : '0.00';
  const isPositive = totalPL >= 0;

  return (
    <Container style={{ paddingTop: '5rem' }}>
      <div className="page-header">
        <h1 className="page-title">My Portfolio</h1>
        <p className="page-subtitle">Track your investments and performance</p>
      </div>

      {loading ? (
        <div className="loading-container"><div className="spinner-custom"></div></div>
      ) : (
        <>
          <Row className="g-3 mb-4">
            <Col md={3} sm={6}>
              <div className="stat-card fade-in-up">
                <div className="stat-icon" style={{ background: 'rgba(99,102,241,0.1)', color: '#818cf8' }}>
                  <FiDollarSign />
                </div>
                <div className="stat-value">
                  ${user ? Number(user.virtualBalance).toLocaleString('en-US', { minimumFractionDigits: 2 }) : '0'}
                </div>
                <div className="stat-label">Available Cash</div>
              </div>
            </Col>
            <Col md={3} sm={6}>
              <div className="stat-card fade-in-up fade-in-up-delay-1">
                <div className="stat-icon" style={{ background: 'rgba(16,185,129,0.1)', color: '#10b981' }}>
                  <FiBriefcase />
                </div>
                <div className="stat-value">${Number(portfolio.totalValue).toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
                <div className="stat-label">Portfolio Value</div>
              </div>
            </Col>
            <Col md={3} sm={6}>
              <div className="stat-card fade-in-up fade-in-up-delay-2">
                <div className="stat-icon" style={{ background: 'rgba(245,158,11,0.1)', color: '#f59e0b' }}>
                  <FiDollarSign />
                </div>
                <div className="stat-value">${Number(totalInvested).toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
                <div className="stat-label">Total Invested</div>
              </div>
            </Col>
            <Col md={3} sm={6}>
              <div className="stat-card fade-in-up fade-in-up-delay-3">
                <div className="stat-icon" style={{ background: isPositive ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', color: isPositive ? '#10b981' : '#ef4444' }}>
                  {isPositive ? <FiTrendingUp /> : <FiTrendingDown />}
                </div>
                <div className="stat-value" style={{ color: isPositive ? 'var(--success)' : 'var(--danger)' }}>
                  {isPositive ? '+' : '-'}${Math.abs(totalPL).toFixed(2)}
                </div>
                <div className="stat-label">Total P/L ({plPercent}%)</div>
              </div>
            </Col>
          </Row>

          <div className="glass-card fade-in-up">
            <h5 style={{ fontWeight: 600, marginBottom: '1rem' }}>Holdings ({portfolio.stocks.length})</h5>
            <PortfolioTable stocks={portfolio.stocks} />
          </div>
        </>
      )}
    </Container>
  );
};

export default Portfolio;
