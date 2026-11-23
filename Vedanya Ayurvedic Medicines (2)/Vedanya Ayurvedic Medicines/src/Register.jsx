import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI, setAuthToken, setStoredUser } from './api';

function Register({ onLoginSuccess }) {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    username: '',
    phone: '',
    role: 'user',
    password: '',
    confirm_password: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (formData.password !== formData.confirm_password) {
      setError('Passwords do not match. Please check your password entry.');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);

    try {
      const data = await authAPI.register({
        full_name: formData.full_name,
        email: formData.email,
        username: formData.username,
        phone: formData.phone,
        role: formData.role,
        password: formData.password
      });

      setAuthToken(data.token);
      setStoredUser(data.user);
      setSuccess(`Account created successfully! Welcome to Vedanya, ${data.user.full_name}.`);

      if (onLoginSuccess) {
        onLoginSuccess(data.user);
      }

      setTimeout(() => {
        if (data.user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/product');
        }
      }, 1200);
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5 mt-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-6">
          <div className="card border-0 shadow-lg rounded-4 overflow-hidden bg-dark text-white">
            <div className="card-header bg-gradient bg-success text-center py-4 border-0">
              <h3 className="fw-bold mb-1">Join Vedanya Ayurveda</h3>
              <p className="small mb-0 opacity-75">Create your Customer or Admin Account</p>
            </div>

            <div className="card-body p-4 p-md-5">
              {error && <div className="alert alert-danger rounded-3 text-center">{error}</div>}
              {success && <div className="alert alert-success rounded-3 text-center">{success}</div>}

              <form onSubmit={handleRegister}>
                {/* Account Type Selector */}
                <div className="mb-4">
                  <label className="form-label text-light fw-medium d-block text-center">Account Role</label>
                  <div className="btn-group w-100" role="group">
                    <input
                      type="radio"
                      className="btn-check"
                      name="role"
                      id="roleUser"
                      value="user"
                      checked={formData.role === 'user'}
                      onChange={handleChange}
                    />
                    <label className="btn btn-outline-success py-2 fw-semibold" htmlFor="roleUser">
                      🛒 Customer (Buy Products)
                    </label>

                    <input
                      type="radio"
                      className="btn-check"
                      name="role"
                      id="roleAdmin"
                      value="admin"
                      checked={formData.role === 'admin'}
                      onChange={handleChange}
                    />
                    <label className="btn btn-outline-warning py-2 fw-semibold" htmlFor="roleAdmin">
                      👑 Administrator (Manage Products)
                    </label>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label text-light fw-medium">Full Name</label>
                    <input
                      type="text"
                      className="form-control bg-secondary bg-opacity-25 text-white border-secondary"
                      name="full_name"
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.full_name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label text-light fw-medium">Phone Number</label>
                    <input
                      type="text"
                      className="form-control bg-secondary bg-opacity-25 text-white border-secondary"
                      name="phone"
                      placeholder="+91 9876543210"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label text-light fw-medium">Email Address</label>
                    <input
                      type="email"
                      className="form-control bg-secondary bg-opacity-25 text-white border-secondary"
                      name="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label text-light fw-medium">Username</label>
                    <input
                      type="text"
                      className="form-control bg-secondary bg-opacity-25 text-white border-secondary"
                      name="username"
                      placeholder="ramesh_123"
                      value={formData.username}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label text-light fw-medium">Password</label>
                    <input
                      type="password"
                      className="form-control bg-secondary bg-opacity-25 text-white border-secondary"
                      name="password"
                      placeholder="At least 6 chars"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-4">
                    <label className="form-label text-light fw-medium">Confirm Password</label>
                    <input
                      type="password"
                      className="form-control bg-secondary bg-opacity-25 text-white border-secondary"
                      name="confirm_password"
                      placeholder="Re-enter password"
                      value={formData.confirm_password}
                      onChange={handleChange}
                      required
                    />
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
                      Registering Account...
                    </span>
                  ) : (
                    'Create Vedanya Account'
                  )}
                </button>
              </form>

              <div className="text-center mt-3">
                <p className="text-secondary small mb-0">
                  Already registered?{' '}
                  <Link to="/login" className="text-success fw-bold text-decoration-none">
                    Sign In Here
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

export default Register;
