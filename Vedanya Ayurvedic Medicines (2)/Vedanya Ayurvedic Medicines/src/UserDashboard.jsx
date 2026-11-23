import React, { useState, useEffect } from 'react';
import { orderAPI, getStoredUser } from './api';
import { Link } from 'react-router-dom';

function UserDashboard() {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const currentUser = getStoredUser();
    setUser(currentUser);
    fetchMyOrders();
  }, []);

  const fetchMyOrders = async () => {
    try {
      const res = await orderAPI.getMyOrders();
      setOrders(res.orders || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch order history.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5 mt-5">
      {/* Profile Card */}
      <div className="bg-dark text-white rounded-4 p-4 p-md-5 mb-5 shadow-lg border border-success border-opacity-50">
        <div className="row align-items-center">
          <div className="col-auto">
            <div
              className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center fw-bold fs-2 shadow"
              style={{ width: '80px', height: '80px' }}
            >
              {user?.full_name ? user.full_name.charAt(0).toUpperCase() : 'U'}
            </div>
          </div>
          <div className="col">
            <h2 className="fw-bold mb-1">{user?.full_name || 'Vedanya Member'}</h2>
            <p className="text-secondary mb-1">
              📧 {user?.email} | 📞 {user?.phone || 'No phone provided'}
            </p>
            <span className="badge bg-success px-3 py-2 rounded-pill fw-semibold">
              {user?.role === 'admin' ? '👑 Administrator Account' : '🛒 Registered Customer'}
            </span>
          </div>
        </div>
      </div>

      {/* Orders Section */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold text-dark mb-0">My Purchased Orders</h3>
        <Link to="/product" className="btn btn-outline-success rounded-pill px-4 fw-bold">
          🛍️ Browse Products
        </Link>
      </div>

      {error && <div className="alert alert-danger rounded-3">{error}</div>}

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-success" role="status"></div>
          <p className="mt-2 text-muted">Loading your orders...</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="card border-0 shadow-sm rounded-4 p-5 text-center bg-light">
          <h4 className="fw-bold text-secondary mb-2">No Orders Found Yet</h4>
          <p className="text-muted mb-4">Explore our authentic Ayurvedic medicines and place your first order!</p>
          <div>
            <Link to="/product" className="btn btn-success btn-lg rounded-pill px-5 fw-bold shadow">
              Shop Ayurvedic Products
            </Link>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {orders.map((ord) => {
            let items = [];
            try {
              items = JSON.parse(ord.items_json);
            } catch (e) {
              items = [];
            }

            return (
              <div key={ord.id} className="col-md-6 col-lg-4">
                <div className="card h-100 border-0 shadow-sm rounded-4">
                  <div className="card-header bg-success text-white d-flex justify-content-between align-items-center rounded-top-4 py-3">
                    <span className="fw-bold">Order #{ord.id}</span>
                    <span className="badge bg-light text-success fw-bold">{ord.status}</span>
                  </div>
                  <div className="card-body p-4">
                    <p className="small text-muted mb-3">
                      🗓️ Placed on: {new Date(ord.created_at).toLocaleDateString()}
                    </p>

                    <h6 className="fw-bold text-dark mb-2">Items Bought:</h6>
                    <ul className="list-group list-group-flush mb-3">
                      {items.map((item, idx) => (
                        <li key={idx} className="list-group-item bg-transparent px-0 d-flex justify-content-between">
                          <span>{item.name}</span>
                          <span className="fw-bold text-success">₹{item.price}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="d-flex justify-content-between align-items-center pt-2 border-top">
                      <span className="fw-bold">Total Paid:</span>
                      <span className="h4 fw-bold text-success mb-0">₹{ord.total_amount}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default UserDashboard;
