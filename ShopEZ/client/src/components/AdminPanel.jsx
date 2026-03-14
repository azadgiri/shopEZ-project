import { useState, useEffect } from 'react';
import { Container, Row, Col, Modal } from 'react-bootstrap';
import { FiPlus, FiEdit2, FiTrash2, FiUsers, FiList, FiBarChart2 } from 'react-icons/fi';
import { toast } from 'react-toastify';
import api from '../services/api';
import TransactionTable from './TransactionTable';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('stocks');
  const [stocks, setStocks] = useState([]);
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingStock, setEditingStock] = useState(null);
  const [stockForm, setStockForm] = useState({
    symbol: '', companyName: '', price: '', dailyHigh: '', dailyLow: '', volume: ''
  });

  useEffect(() => { loadData(); }, [activeTab]);

  const loadData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'stocks') {
        const res = await api.get('/stocks');
        setStocks(res.data);
      } else if (activeTab === 'users') {
        const res = await api.get('/admin/users');
        setUsers(res.data);
      } else if (activeTab === 'transactions') {
        const res = await api.get('/admin/transactions');
        setTransactions(res.data);
      }
    } catch (err) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const openAddModal = () => {
    setEditingStock(null);
    setStockForm({ symbol: '', companyName: '', price: '', dailyHigh: '', dailyLow: '', volume: '' });
    setShowModal(true);
  };

  const openEditModal = (stock) => {
    setEditingStock(stock);
    setStockForm({
      symbol: stock.symbol,
      companyName: stock.companyName,
      price: stock.price,
      dailyHigh: stock.dailyHigh,
      dailyLow: stock.dailyLow,
      volume: stock.volume
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingStock) {
        await api.put(`/stocks/${editingStock._id}`, stockForm);
        toast.success('Stock updated successfully');
      } else {
        await api.post('/stocks', stockForm);
        toast.success('Stock created successfully');
      }
      setShowModal(false);
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id, symbol) => {
    if (!window.confirm(`Delete ${symbol}? This cannot be undone.`)) return;
    try {
      await api.delete(`/stocks/${id}`);
      toast.success(`${symbol} deleted`);
      loadData();
    } catch (err) {
      toast.error('Delete failed');
    }
  };

  return (
    <Row>
      <Col md={3}>
        <div className="admin-sidebar">
          <button className={`admin-nav-item ${activeTab === 'stocks' ? 'active' : ''}`}
            onClick={() => setActiveTab('stocks')}>
            <FiBarChart2 /> Stocks
          </button>
          <button className={`admin-nav-item ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}>
            <FiUsers /> Users
          </button>
          <button className={`admin-nav-item ${activeTab === 'transactions' ? 'active' : ''}`}
            onClick={() => setActiveTab('transactions')}>
            <FiList /> Transactions
          </button>
        </div>
      </Col>

      <Col md={9}>
        {loading ? (
          <div className="loading-container"><div className="spinner-custom"></div></div>
        ) : (
          <>
            {activeTab === 'stocks' && (
              <div className="glass-card">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 style={{ margin: 0, fontWeight: 600 }}>Manage Stocks ({stocks.length})</h5>
                  <button className="btn btn-primary-gradient btn-sm" onClick={openAddModal} id="admin-add-stock-btn">
                    <FiPlus /> Add Stock
                  </button>
                </div>
                <div className="table-responsive">
                  <table className="table table-dark-custom">
                    <thead>
                      <tr>
                        <th>Symbol</th>
                        <th>Company</th>
                        <th>Price</th>
                        <th>High</th>
                        <th>Low</th>
                        <th>Volume</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stocks.map(s => (
                        <tr key={s._id}>
                          <td><strong style={{ color: 'var(--accent-secondary)' }}>{s.symbol}</strong></td>
                          <td style={{ color: 'var(--text-secondary)' }}>{s.companyName}</td>
                          <td>${Number(s.price).toFixed(2)}</td>
                          <td style={{ color: 'var(--success)' }}>${Number(s.dailyHigh).toFixed(2)}</td>
                          <td style={{ color: 'var(--danger)' }}>${Number(s.dailyLow).toFixed(2)}</td>
                          <td>{(s.volume / 1e6).toFixed(1)}M</td>
                          <td>
                            <button className="btn btn-outline-custom btn-sm me-1" onClick={() => openEditModal(s)} style={{ padding: '4px 8px' }}>
                              <FiEdit2 />
                            </button>
                            <button className="btn btn-danger-custom btn-sm" onClick={() => handleDelete(s._id, s.symbol)} style={{ padding: '4px 8px' }}>
                              <FiTrash2 />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="glass-card">
                <h5 style={{ fontWeight: 600, marginBottom: '1rem' }}>Users ({users.length})</h5>
                <div className="table-responsive">
                  <table className="table table-dark-custom">
                    <thead>
                      <tr><th>Name</th><th>Email</th><th>Role</th><th>Balance</th><th>Joined</th></tr>
                    </thead>
                    <tbody>
                      {users.map(u => (
                        <tr key={u._id}>
                          <td>{u.name}</td>
                          <td style={{ color: 'var(--text-secondary)' }}>{u.email}</td>
                          <td><span className={u.role === 'ADMIN' ? 'badge-admin' : 'badge-user'}>{u.role}</span></td>
                          <td style={{ fontWeight: 600 }}>${Number(u.virtualBalance).toLocaleString()}</td>
                          <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                            {new Date(u.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'transactions' && (
              <div className="glass-card">
                <h5 style={{ fontWeight: 600, marginBottom: '1rem' }}>All Transactions ({transactions.length})</h5>
                <TransactionTable transactions={transactions} />
              </div>
            )}
          </>
        )}
      </Col>

      <Modal show={showModal} onHide={() => setShowModal(false)} className="modal-dark" centered>
        <Modal.Header closeButton>
          <Modal.Title style={{ fontWeight: 600 }}>
            {editingStock ? `Edit ${editingStock.symbol}` : 'Add New Stock'}
          </Modal.Title>
        </Modal.Header>
        <form onSubmit={handleSubmit}>
          <Modal.Body>
            <div className="mb-3">
              <label className="form-label-custom">Symbol</label>
              <input className="form-control form-control-dark" value={stockForm.symbol}
                onChange={e => setStockForm({...stockForm, symbol: e.target.value})}
                required disabled={!!editingStock} placeholder="e.g. AAPL" />
            </div>
            <div className="mb-3">
              <label className="form-label-custom">Company Name</label>
              <input className="form-control form-control-dark" value={stockForm.companyName}
                onChange={e => setStockForm({...stockForm, companyName: e.target.value})}
                required placeholder="e.g. Apple Inc." />
            </div>
            <Row>
              <Col md={4}>
                <div className="mb-3">
                  <label className="form-label-custom">Price</label>
                  <input type="number" step="0.01" className="form-control form-control-dark"
                    value={stockForm.price} onChange={e => setStockForm({...stockForm, price: e.target.value})}
                    required placeholder="0.00" />
                </div>
              </Col>
              <Col md={4}>
                <div className="mb-3">
                  <label className="form-label-custom">Daily High</label>
                  <input type="number" step="0.01" className="form-control form-control-dark"
                    value={stockForm.dailyHigh} onChange={e => setStockForm({...stockForm, dailyHigh: e.target.value})}
                    placeholder="0.00" />
                </div>
              </Col>
              <Col md={4}>
                <div className="mb-3">
                  <label className="form-label-custom">Daily Low</label>
                  <input type="number" step="0.01" className="form-control form-control-dark"
                    value={stockForm.dailyLow} onChange={e => setStockForm({...stockForm, dailyLow: e.target.value})}
                    placeholder="0.00" />
                </div>
              </Col>
            </Row>
            <div className="mb-3">
              <label className="form-label-custom">Volume</label>
              <input type="number" className="form-control form-control-dark"
                value={stockForm.volume} onChange={e => setStockForm({...stockForm, volume: e.target.value})}
                placeholder="e.g. 1000000" />
            </div>
          </Modal.Body>
          <Modal.Footer>
            <button type="button" className="btn btn-outline-custom" onClick={() => setShowModal(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary-gradient">
              {editingStock ? 'Update' : 'Create'} Stock
            </button>
          </Modal.Footer>
        </form>
      </Modal>
    </Row>
  );
};

export default AdminPanel;
