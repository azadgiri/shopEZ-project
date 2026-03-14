import { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import api from '../services/api';
import TransactionTable from '../components/TransactionTable';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTransactions = async () => {
      try {
        const res = await api.get('/portfolio/transactions');
        setTransactions(res.data);
      } catch { }
      setLoading(false);
    };
    loadTransactions();
  }, []);

  return (
    <Container style={{ paddingTop: '5rem' }}>
      <div className="page-header">
        <h1 className="page-title">Transaction History</h1>
        <p className="page-subtitle">{transactions.length} transactions recorded</p>
      </div>

      {loading ? (
        <div className="loading-container"><div className="spinner-custom"></div></div>
      ) : (
        <div className="glass-card fade-in-up">
          <TransactionTable transactions={transactions} />
        </div>
      )}
    </Container>
  );
};

export default Transactions;
