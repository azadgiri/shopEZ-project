import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiTrendingUp, FiBarChart2, FiBriefcase, FiList, FiSettings, FiLogOut, FiLogIn, FiUserPlus } from 'react-icons/fi';

const AppNavbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <Navbar expand="lg" fixed="top" className="navbar-shopez">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <span className="navbar-brand-text">
            <FiTrendingUp style={{ marginRight: '8px', verticalAlign: '-2px' }} />
            ShopEZ
          </span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" style={{ borderColor: 'rgba(99,102,241,0.3)' }}>
          <span style={{ color: '#818cf8', fontSize: '1.5rem' }}>☰</span>
        </Navbar.Toggle>
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto" style={{ gap: '4px' }}>
            <Nav.Link as={Link} to="/" className={`nav-link-custom ${isActive('/')}`}>
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/market" className={`nav-link-custom ${isActive('/market')}`}>
              <FiBarChart2 style={{ marginRight: '4px' }} /> Market
            </Nav.Link>
            {user && (
              <>
                <Nav.Link as={Link} to="/portfolio" className={`nav-link-custom ${isActive('/portfolio')}`}>
                  <FiBriefcase style={{ marginRight: '4px' }} /> Portfolio
                </Nav.Link>
                <Nav.Link as={Link} to="/transactions" className={`nav-link-custom ${isActive('/transactions')}`}>
                  <FiList style={{ marginRight: '4px' }} /> Transactions
                </Nav.Link>
                {user.role === 'ADMIN' && (
                  <Nav.Link as={Link} to="/admin" className={`nav-link-custom ${isActive('/admin')}`}>
                    <FiSettings style={{ marginRight: '4px' }} /> Admin
                  </Nav.Link>
                )}
              </>
            )}
          </Nav>
          <Nav style={{ gap: '8px', alignItems: 'center' }}>
            {user ? (
              <>
                <span className="balance-badge">
                  💰 ${Number(user.virtualBalance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 500, padding: '0 8px' }}>
                  {user.name}
                </span>
                <button onClick={handleLogout} className="btn btn-outline-custom btn-sm" style={{ fontSize: '0.85rem' }}>
                  <FiLogOut style={{ marginRight: '4px' }} /> Logout
                </button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login" className="btn btn-outline-custom btn-sm" style={{ fontSize: '0.85rem' }}>
                  <FiLogIn style={{ marginRight: '4px' }} /> Login
                </Nav.Link>
                <Nav.Link as={Link} to="/register" className="btn btn-primary-gradient btn-sm" style={{ fontSize: '0.85rem' }}>
                  <FiUserPlus style={{ marginRight: '4px' }} /> Register
                </Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
