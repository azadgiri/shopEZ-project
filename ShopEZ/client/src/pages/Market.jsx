import { useState, useEffect, useCallback } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FiSearch, FiRefreshCw } from 'react-icons/fi';
import api from '../services/api';
import StockCard from '../components/StockCard';

const Market = () => {
  const [stocks, setStocks] = useState([]);
  const [filteredStocks, setFilteredStocks] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  const loadStocks = useCallback(async () => {
    try {
      const res = await api.get('/stocks');
      setStocks(res.data);
      setLastRefresh(new Date());
    } catch { }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadStocks();
    const interval = setInterval(loadStocks, 10000);
    return () => clearInterval(interval);
  }, [loadStocks]);

  useEffect(() => {
    if (search.trim()) {
      const q = search.toLowerCase();
      setFilteredStocks(
        stocks.filter(s =>
          s.symbol.toLowerCase().includes(q) ||
          s.companyName.toLowerCase().includes(q)
        )
      );
    } else {
      setFilteredStocks(stocks);
    }
  }, [search, stocks]);

  return (
    <Container style={{ paddingTop: '5rem' }}>
      <div className="page-header">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
          <div>
            <h1 className="page-title">
              <span className="pulse-dot"></span> Live Market
            </h1>
            <p className="page-subtitle">
              {stocks.length} stocks • Updated {lastRefresh.toLocaleTimeString()}
            </p>
          </div>
          <div className="d-flex gap-3 align-items-center">
            <div className="search-container">
              <FiSearch className="search-icon" />
              <input
                type="text"
                className="form-control form-control-dark"
                placeholder="Search stocks..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                id="market-search-input"
              />
            </div>
            <button className="btn btn-outline-custom btn-sm" onClick={loadStocks} id="market-refresh-btn">
              <FiRefreshCw /> Refresh
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading-container"><div className="spinner-custom"></div></div>
      ) : filteredStocks.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <p style={{ fontSize: '1.1rem' }}>No stocks found matching "{search}"</p>
        </div>
      ) : (
        <Row className="g-3 mb-4">
          {filteredStocks.map(stock => (
            <Col lg={4} md={6} key={stock._id}>
              <StockCard stock={stock} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default Market;
