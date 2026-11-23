import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import image from "./assets/logo.png";
import { getStoredUser, logoutUser } from './api';

function Nav({ currentUser, onLogout }) {
  const [user, setUser] = useState(currentUser || null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const syncUser = getStoredUser();
    setUser(syncUser);
  }, [location, currentUser]);

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    if (onLogout) onLogout();
    navigate('/login');
  };

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow">
        <div className="container-fluid nav-inner px-4">
          <Link className="navbar-brand logo-wrap d-flex align-items-center gap-2" to="/">
            <img className="logo" src={image} alt="Logo" style={{ height: '40px' }} />
            <span className="fw-bold text-success">Vedanya Ayurveda</span>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto ms-lg-4">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/vedanyaHoney">Vedanya Honey</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fw-semibold text-success" to="/product">🛍️ Shop Products</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
            </ul>

            {/* Auth Buttons */}
            <div className="d-flex align-items-center gap-2">
              {user ? (
                <>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="btn btn-warning btn-sm rounded-pill px-3 fw-bold">
                      👑 Admin Panel
                    </Link>
                  )}
                  <Link to="/profile" className="btn btn-outline-success btn-sm rounded-pill px-3 fw-semibold">
                    👤 My Orders ({user.full_name})
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="btn btn-outline-danger btn-sm rounded-pill px-3"
                  >
                    🚪 Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn btn-outline-light btn-sm rounded-pill px-3 fw-semibold">
                    Sign In
                  </Link>
                  <Link to="/register" className="btn btn-success btn-sm rounded-pill px-3 fw-bold shadow-sm">
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Nav;
