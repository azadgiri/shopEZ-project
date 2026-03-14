import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiMail, FiLock, FiTrendingUp } from 'react-icons/fi';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      toast.error('Please fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      await register(name, email, password);
      toast.success('Account created! Welcome to ShopEZ!');
      navigate('/market');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card fade-in-up">
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <FiTrendingUp size={36} style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem' }} />
        </div>
        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Start trading with $100,000 virtual balance</p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label-custom" htmlFor="register-name">
              <FiUser style={{ marginRight: '6px' }} /> Full Name
            </label>
            <input type="text" id="register-name" className="form-control form-control-dark"
              placeholder="John Doe" value={name} onChange={e => setName(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label-custom" htmlFor="register-email">
              <FiMail style={{ marginRight: '6px' }} /> Email
            </label>
            <input type="email" id="register-email" className="form-control form-control-dark"
              placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label-custom" htmlFor="register-password">
              <FiLock style={{ marginRight: '6px' }} /> Password
            </label>
            <input type="password" id="register-password" className="form-control form-control-dark"
              placeholder="Min 6 characters" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <div className="mb-4">
            <label className="form-label-custom" htmlFor="register-confirm">
              <FiLock style={{ marginRight: '6px' }} /> Confirm Password
            </label>
            <input type="password" id="register-confirm" className="form-control form-control-dark"
              placeholder="Re-enter password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary-gradient w-100" disabled={loading} id="register-submit-btn">
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--accent-secondary)', textDecoration: 'none', fontWeight: 600 }}>
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
