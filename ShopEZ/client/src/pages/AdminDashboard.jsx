import { Container } from 'react-bootstrap';
import AdminPanel from '../components/AdminPanel';

const AdminDashboard = () => {
  return (
    <Container style={{ paddingTop: '5rem' }}>
      <div className="page-header">
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="page-subtitle">Manage stocks, monitor users, and view transactions</p>
      </div>
      <AdminPanel />
    </Container>
  );
};

export default AdminDashboard;
