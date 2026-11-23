import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI, setAuthToken, setStoredUser } from './api';

function Login({ onLoginSuccess }) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const data = await authAPI.login({ login, password });
      setAuthToken(data.token);
      setStoredUser(data.user);
      setSuccess(`Welcome back, ${data.user.full_name}! Redirecting...`);

      if (onLoginSuccess) {
        onLoginSuccess(data.user);
      }

      setTimeout(() => {
        if (data.user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/product');
        }
      }, 1000);
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  // Demo Autofill Shortcuts
  const fillDemoCustomer = () => {
    setLogin('user@vedanya.com');
    setPassword('user123');
  };

  const fillDemoAdmin = () => {
    setLogin('admin@vedanya.com');
    setPassword('admin123');
  };

  return (
    <div className="container py-5 mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card border-0 shadow-lg rounded-4 overflow-hidden bg-dark text-white">
            <div className="card-header bg-gradient bg-success text-center py-4 border-0">
              <h3 className="fw-bold mb-1">Vedanya Ayurveda</h3>
              <p className="small mb-0 opacity-75">Sign in to your account</p>
            </div>

            <div className="card-body p-4 p-md-5">
              {error && <div className="alert alert-danger rounded-3 text-center">{error}</div>}
              {success && <div className="alert alert-success rounded-3 text-center">{success}</div>}

              {/* Demo Fill Shortcuts */}
              <div className="mb-4 text-center">
                <span className="small text-muted d-block mb-2">Quick Demo Credentials:</span>
                <div className="d-flex justify-content-center gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-info btn-sm rounded-pill px-3"
                    onClick={fillDemoCustomer}
                  >
                    👤 Demo Customer
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-warning btn-sm rounded-pill px-3"
                    onClick={fillDemoAdmin}
                  >
                    👑 Demo Admin
                  </button>
                </div>
              </div>

              <form onSubmit={handleLogin}>
                <div className="mb-3">
                  <label className="form-label text-light fw-medium">Email or Username</label>
                  <input
                    type="text"
                    className="form-control form-control-lg bg-secondary bg-opacity-25 text-white border-secondary"
                    placeholder="Enter email or username"
                    value={login}
                    onChange={(e) => setLogin(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label text-light fw-medium">Password</label>
                  <div className="input-group">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className="form-control form-control-lg bg-secondary bg-opacity-25 text-white border-secondary"
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      className="btn btn-outline-secondary text-white"
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? '🙈 Hide' : '👁️ Show'}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-success btn-lg w-100 rounded-3 fw-bold mb-3 shadow"
                  disabled={loading}
                >
                  {loading ? (
                    <span>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Signing In...
                    </span>
                  ) : (
                    'Sign In to Vedanya'
                  )}
                </button>
              </form>

              <div className="text-center mt-3">
                <p className="text-secondary small mb-0">
                  Don't have an account?{' '}
                  <Link to="/register" className="text-success fw-bold text-decoration-none">
                    Register Here
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
