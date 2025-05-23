import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../api/authService';
import './css/loginPage.css';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (authService.isLoggedIn()) {
      const decodedToken = authService.getDecodedToken();
      let role = decodedToken?.role || decodedToken?.authorities?.[0];
      if (role?.startsWith('ROLE_')) {
        role = role.replace('ROLE_', '').toUpperCase();
      }

      switch (role) {
        case 'EMPLOYEE':
          navigate('/track-orders');
          break;
        case 'ADMIN':
          navigate('/admin');
          break;
        case 'DRIVER':
          navigate('/user/packages');
          break;
        default:
          break;
      }
    }
  }, [navigate]);

  const handleLogin = async () => {
    setLoading(true);
    setError('');
    try {
      await authService.login(email, password);

      let role = null;
      if (authService.isLoggedIn()) {
        const decodedToken = authService.getDecodedToken();
        role = decodedToken?.role || decodedToken?.authorities?.[0];

        if (role?.startsWith("ROLE_")) {
          role = role.replace("ROLE_", "").toUpperCase();
        }
      }

      switch (role) {
        case 'EMPLOYEE':
          navigate('/track-orders');
          break;
        case 'ADMIN':
          navigate('/admin');
          break;
        case 'DRIVER':
          navigate('/user/packages');
          break;
        default:
          setError('Unknown role. Contact admin.');
      }
    } catch (err) {
      setError('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h1>Sign In</h1>
        <form className="login-form" onSubmit={(e) => e.preventDefault()}>
          {error && <div className="error-message">{error}</div>}
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="form-footer">
            <button
              type="submit"
              className="login-button"
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
