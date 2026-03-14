import { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiTrendingUp, FiDollarSign, FiBarChart2, FiShield } from 'react-icons/fi';
import api from '../services/api';
import StockCard from '../components/StockCard';

const Home = () => {
  const [featuredStocks, setFeaturedStocks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStocks = async () => {
      try {
        const res = await api.get('/stocks');
        setFeaturedStocks(res.data.slice(0, 6));
      } catch { }
      setLoading(false);
    };
    loadStocks();
  }, []);

  const features = [
    { icon: <FiBarChart2 />, title: 'Real-Time Market', desc: 'Live stock prices updated every 10 seconds with realistic market simulation.', color: '#6366f1' },
    { icon: <FiDollarSign />, title: 'Virtual Trading', desc: 'Start with $100,000 virtual balance to practice trading risk-free.', color: '#10b981' },
    { icon: <FiTrendingUp />, title: 'Portfolio Tracking', desc: 'Monitor your investments with real-time P&L calculations.', color: '#f59e0b' },
    { icon: <FiShield />, title: 'Secure Platform', desc: 'JWT authentication and encrypted passwords keep your account safe.', color: '#ef4444' }
  ];

  return (
    <>
      {/* Hero */}
      <section className="hero-section">
        <Container>
          <h1 className="hero-title fade-in-up">
            Trade Smarter with<br />
            <span className="gradient-text">ShopEZ Trading</span>
          </h1>
          <p className="hero-subtitle fade-in-up fade-in-up-delay-1">
            Practice stock trading with virtual money. Browse real-time market data,
            build your portfolio, and master the art of investing — all risk-free.
          </p>
          <div className="d-flex gap-3 justify-content-center fade-in-up fade-in-up-delay-2">
            <Link to="/market" className="btn btn-primary-gradient btn-lg">
              Explore Market
            </Link>
            <Link to="/register" className="btn btn-outline-custom btn-lg">
              Get Started Free
            </Link>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <Container>
        <Row className="g-4 mb-5">
          {[ 
            { value: '12+', label: 'Listed Stocks', bg: 'rgba(99,102,241,0.1)', color: '#818cf8' },
            { value: '$100K', label: 'Starting Balance', bg: 'rgba(16,185,129,0.1)', color: '#10b981' },
            { value: '10s', label: 'Price Updates', bg: 'rgba(245,158,11,0.1)', color: '#f59e0b' },
            { value: '24/7', label: 'Market Access', bg: 'rgba(239,68,68,0.1)', color: '#ef4444' }
          ].map((s, i) => (
            <Col md={3} sm={6} key={i}>
              <div className={`stat-card fade-in-up fade-in-up-delay-${i + 1}`}>
                <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            </Col>
          ))}
        </Row>

        {/* Features */}
        <Row className="g-4 mb-5">
          <Col xs={12}><h2 style={{ fontWeight: 700, textAlign: 'center', marginBottom: '2rem' }}>Why ShopEZ?</h2></Col>
          {features.map((f, i) => (
            <Col md={3} sm={6} key={i}>
              <div className="glass-card text-center fade-in-up" style={{ minHeight: '220px' }}>
                <div className="stat-icon" style={{ background: `${f.color}15`, color: f.color }}>
                  {f.icon}
                </div>
                <h5 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>{f.title}</h5>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{f.desc}</p>
              </div>
            </Col>
          ))}
        </Row>

        {/* Featured Stocks */}
        <div className="mb-5">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 style={{ fontWeight: 700 }}>
              <span className="pulse-dot"></span> Featured Stocks
            </h2>
            <Link to="/market" className="btn btn-outline-custom btn-sm">View All →</Link>
          </div>
          {loading ? (
            <div className="loading-container"><div className="spinner-custom"></div></div>
          ) : (
            <Row className="g-3">
              {featuredStocks.map(stock => (
                <Col md={4} sm={6} key={stock._id}>
                  <StockCard stock={stock} />
                </Col>
              ))}
            </Row>
          )}
        </div>
      </Container>
    </>
  );
};

export default Home;
