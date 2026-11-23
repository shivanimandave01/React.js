import React, { useState, useEffect } from 'react';
import { productAPI, orderAPI } from './api';

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('products'); // 'products' | 'orders'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // New Product Form State
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Ayurvedic',
    price: '',
    description: '',
    image: '',
    stock: 50
  });
  const [isAdding, setIsAdding] = useState(false);

  // Edit Product Modal State
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const prodRes = await productAPI.getAll();
      setProducts(prodRes.products || []);

      const orderRes = await orderAPI.getAllOrders();
      setOrders(orderRes.orders || []);
    } catch (err) {
      setError(err.message || 'Failed to load administrator data.');
    } finally {
      setLoading(false);
    }
  };

  // Add Product Handler
  const handleAddProduct = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const res = await productAPI.add(newProduct);
      setSuccess('New Ayurvedic product added successfully to SQLite Database!');
      setProducts([res.product, ...products]);
      setNewProduct({
        name: '',
        category: 'Ayurvedic',
        price: '',
        description: '',
        image: '',
        stock: 50
      });
      setIsAdding(false);
    } catch (err) {
      setError(err.message || 'Failed to add product.');
    }
  };

  // Edit Product Handler
  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    if (!editingProduct) return;
    setError('');
    setSuccess('');

    try {
      const res = await productAPI.update(editingProduct.id, editingProduct);
      setSuccess(`Updated product: ${editingProduct.name}`);
      setProducts(products.map((p) => (p.id === editingProduct.id ? res.product : p)));
      setEditingProduct(null);
    } catch (err) {
      setError(err.message || 'Failed to update product.');
    }
  };

  // Delete Product Handler
  const handleDeleteProduct = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;

    try {
      await productAPI.delete(id);
      setSuccess(`Product "${name}" deleted from database.`);
      setProducts(products.filter((p) => p.id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete product.');
    }
  };

  return (
    <div className="container py-5 mt-5">
      {/* Header Banner */}
      <div className="bg-dark text-white rounded-4 p-4 p-md-5 mb-4 shadow-lg border border-success border-opacity-50">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
          <div>
            <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold mb-2">
              👑 Administrator Portal
            </span>
            <h2 className="fw-bold mb-1">Vedanya Ayurvedic Management</h2>
            <p className="text-secondary mb-0">Add, update, or remove products and manage customer purchases.</p>
          </div>
          <div className="d-flex gap-2">
            <button
              className={`btn ${activeTab === 'products' ? 'btn-success' : 'btn-outline-light'} px-4 py-2 fw-semibold rounded-pill`}
              onClick={() => setActiveTab('products')}
            >
              📦 Product Inventory ({products.length})
            </button>
            <button
              className={`btn ${activeTab === 'orders' ? 'btn-success' : 'btn-outline-light'} px-4 py-2 fw-semibold rounded-pill`}
              onClick={() => setActiveTab('orders')}
            >
              📑 Customer Orders ({orders.length})
            </button>
          </div>
        </div>
      </div>

      {error && <div className="alert alert-danger rounded-3 alert-dismissible">{error}</div>}
      {success && <div className="alert alert-success rounded-3 alert-dismissible">{success}</div>}

      {/* PRODUCTS TAB */}
      {activeTab === 'products' && (
        <div>
          {/* Add Product Button / Form Toggle */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="fw-bold text-dark mb-0">Ayurvedic Product Database</h4>
            <button
              className="btn btn-success rounded-pill px-4 fw-bold shadow-sm"
              onClick={() => setIsAdding(!isAdding)}
            >
              {isAdding ? '❌ Close Form' : '➕ Add New Product'}
            </button>
          </div>

          {/* Add Product Form */}
          {isAdding && (
            <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-light">
              <h5 className="fw-bold mb-3 text-success">Add New Product to Shop</h5>
              <form onSubmit={handleAddProduct}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-medium">Product Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Organic Aloe Vera Juice"
                      value={newProduct.name}
                      onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="col-md-3 mb-3">
                    <label className="form-label fw-medium">Category</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Skin & Hair Care"
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    />
                  </div>
                  <div className="col-md-3 mb-3">
                    <label className="form-label fw-medium">Price (₹) *</label>
                    <input
                      type="number"
                      step="0.01"
                      className="form-control"
                      placeholder="450"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-medium">Image URL</label>
                    <input
                      type="url"
                      className="form-control"
                      placeholder="https://images.unsplash.com/..."
                      value={newProduct.image}
                      onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-medium">Stock Available</label>
                    <input
                      type="number"
                      className="form-control"
                      value={newProduct.stock}
                      onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-medium">Description</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Enter product features, ingredients, and Ayurvedic benefits..."
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-success fw-bold px-4 rounded-pill">
                  💾 Save Product to Database
                </button>
              </form>
            </div>
          )}

          {/* Edit Product Modal / Form */}
          {editingProduct && (
            <div className="card border-primary shadow-lg rounded-4 p-4 mb-4 bg-white">
              <h5 className="fw-bold mb-3 text-primary">✏️ Edit Product: {editingProduct.name}</h5>
              <form onSubmit={handleUpdateProduct}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-medium">Product Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={editingProduct.name}
                      onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="col-md-3 mb-3">
                    <label className="form-label fw-medium">Price (₹)</label>
                    <input
                      type="number"
                      step="0.01"
                      className="form-control"
                      value={editingProduct.price}
                      onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })}
                      required
                    />
                  </div>
                  <div className="col-md-3 mb-3">
                    <label className="form-label fw-medium">Stock</label>
                    <input
                      type="number"
                      className="form-control"
                      value={editingProduct.stock}
                      onChange={(e) => setEditingProduct({ ...editingProduct, stock: e.target.value })}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-medium">Description</label>
                  <textarea
                    className="form-control"
                    rows="2"
                    value={editingProduct.description}
                    onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  ></textarea>
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary fw-bold rounded-pill px-4">
                    Update Product
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary rounded-pill px-4"
                    onClick={() => setEditingProduct(null)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Products List Table */}
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-success" role="status"></div>
              <p className="mt-2 text-muted">Loading products from SQLite database...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="alert alert-info text-center py-4 rounded-4">
              No products found in database. Click "Add New Product" to populate the inventory.
            </div>
          ) : (
            <div className="table-responsive bg-white rounded-4 shadow-sm border p-3">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-dark">
                  <tr>
                    <th>ID</th>
                    <th>Image</th>
                    <th>Product Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((prod) => (
                    <tr key={prod.id}>
                      <td className="fw-bold">{prod.id}</td>
                      <td>
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="rounded-3 object-fit-cover"
                          style={{ width: '50px', height: '50px' }}
                        />
                      </td>
                      <td>
                        <div className="fw-bold">{prod.name}</div>
                        <small className="text-muted text-truncate d-inline-block" style={{ maxWidth: '250px' }}>
                          {prod.description}
                        </small>
                      </td>
                      <td>
                        <span className="badge bg-secondary">{prod.category}</span>
                      </td>
                      <td className="fw-bold text-success">₹{prod.price}</td>
                      <td>
                        <span className={`badge ${prod.stock > 10 ? 'bg-success' : 'bg-danger'}`}>
                          {prod.stock} in stock
                        </span>
                      </td>
                      <td>
                        <div className="btn-group btn-group-sm">
                          <button
                            className="btn btn-outline-primary"
                            onClick={() => setEditingProduct(prod)}
                          >
                            ✏️ Edit
                          </button>
                          <button
                            className="btn btn-outline-danger"
                            onClick={() => handleDeleteProduct(prod.id, prod.name)}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ORDERS TAB */}
      {activeTab === 'orders' && (
        <div>
          <h4 className="fw-bold text-dark mb-4">Customer Order History</h4>

          {orders.length === 0 ? (
            <div className="alert alert-secondary text-center py-4 rounded-4">
              No orders placed yet. As customers buy products, orders will appear here.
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
                      <div className="card-header bg-light d-flex justify-content-between align-items-center rounded-top-4 py-3">
                        <span className="fw-bold text-success">Order #{ord.id}</span>
                        <span className="badge bg-success">{ord.status}</span>
                      </div>
                      <div className="card-body">
                        <h6 className="fw-bold mb-1">Customer: {ord.user_name}</h6>
                        <p className="small text-muted mb-2">Date: {new Date(ord.created_at).toLocaleString()}</p>

                        <div className="border-top border-bottom py-2 my-2">
                          <span className="small text-uppercase text-secondary fw-bold">Items Purchased:</span>
                          <ul className="list-unstyled mb-0 mt-1">
                            {items.map((item, idx) => (
                              <li key={idx} className="small d-flex justify-content-between">
                                <span>• {item.name} (x{item.quantity || 1})</span>
                                <span className="fw-semibold">₹{item.price}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="d-flex justify-content-between align-items-center mt-3">
                          <span className="fw-bold">Total Amount Paid:</span>
                          <span className="h5 fw-bold text-success mb-0">₹{ord.total_amount}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
