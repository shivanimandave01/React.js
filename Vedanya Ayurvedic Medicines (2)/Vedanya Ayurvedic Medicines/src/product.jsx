import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productAPI, orderAPI, getStoredUser, getAuthToken } from './api';

import HoneywithFigs from "./assets/Dried fig and Dates.png";
import RawHoney from "./assets/Raw Honey.png";
import vedanya_honey_bottle from "./assets/vedanya_honey_bottle.png";
import vedanya_honey_cinnamon_jar from "./assets/vedanya_honey_cinnamon_jar.png";
import vedanya_choco_honey_bites from "./assets/vedanya_choco_honey_bites.png";
import hairoil from "./assets/hairoil.png";

const fallbackProducts = [
  {
    id: 101,
    name: "Honey with Figs & Dates",
    category: "Honey",
    price: 499,
    description: "A naturally sweet, nourishing blend of honey with dried figs and dates.",
    image: HoneywithFigs,
    stock: 50
  },
  {
    id: 102,
    name: "Raw Forest Honey",
    category: "Honey",
    price: 399,
    description: "Pure, unprocessed honey collected straight from natural hives.",
    image: RawHoney,
    stock: 60
  },
  {
    id: 103,
    name: "Amla Infused Honey",
    category: "Immunity",
    price: 450,
    description: "Honey infused with amla for a natural boost of Vitamin C.",
    image: vedanya_honey_bottle,
    stock: 45
  },
  {
    id: 104,
    name: "Cinnamon Honey",
    category: "Health",
    price: 420,
    description: "A warm, spiced honey blend that supports healthy metabolism.",
    image: vedanya_honey_cinnamon_jar,
    stock: 40
  },
  {
    id: 105,
    name: "Choco Honey Bites",
    category: "Sweets",
    price: 299,
    description: "Indulgent honey-inspired chocolate bites in a premium gift-ready box.",
    image: vedanya_choco_honey_bites,
    stock: 80
  },
  {
    id: 106,
    name: "Herbal Hair Oil",
    category: "Personal Care",
    price: 350,
    description: "Strengthens of hair roots & reduces hair fall naturally.",
    image: hairoil,
    stock: 70
  }
];

function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Purchasing modal state
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [address, setAddress] = useState('');
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState('');
  const [orderError, setOrderError] = useState('');

  const navigate = useNavigate();
  const currentUser = getStoredUser();
  const token = getAuthToken();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await productAPI.getAll();
      if (res.products && res.products.length > 0) {
        setProducts(res.products);
      } else {
        setProducts(fallbackProducts);
      }
    } catch (err) {
      console.warn('Backend server offline or loading fallback products:', err);
      setProducts(fallbackProducts);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenBuyModal = (product) => {
    setOrderSuccess('');
    setOrderError('');

    if (!token || !currentUser) {
      alert('Please log in to purchase Vedanya products!');
      navigate('/login');
      return;
    }

    setSelectedProduct(product);
    setQuantity(1);
    setAddress('Default Delivery Address, Sector 48, Gurgaon');
  };

  const handleConfirmPurchase = async () => {
    if (!selectedProduct) return;
    setOrderError('');
    setOrderSuccess('');
    setOrderLoading(true);

    try {
      const totalAmount = selectedProduct.price * quantity;
      const orderItems = [
        {
          id: selectedProduct.id,
          name: selectedProduct.name,
          price: selectedProduct.price,
          quantity: quantity
        }
      ];

      await orderAPI.placeOrder({
        items: orderItems,
        total_amount: totalAmount,
        shipping_address: address
      });

      setOrderSuccess(`🎉 Order Placed Successfully for ${selectedProduct.name}!`);
      setTimeout(() => {
        setSelectedProduct(null);
        navigate('/profile');
      }, 1500);
    } catch (err) {
      setOrderError(err.message || 'Failed to place order. Please try again.');
    } finally {
      setOrderLoading(false);
    }
  };

  return (
    <div className="product py-5 mt-4">
      <div className="Infomainbody text-center py-4 bg-dark text-white rounded-4 container mb-5 shadow-lg">
        <div className="Name mb-3">
          <h2 className="fw-bold text-success mb-1">Vedanya Ayurvedic Medicines</h2>
          <h6 className="text-secondary">Pure • Natural • Authenticated</h6>
        </div>
        <div className="cardName max-w-lg mx-auto">
          <h4 className="fw-bold">🌿 Handcrafted Herbal Remedies</h4>
          <p className="text-secondary mb-0">
            Explore our database of authentic Ayurvedic formulations. Users can buy products directly, and Admins can manage inventory.
          </p>
        </div>
      </div>

      <div className="productbody container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold text-dark mb-0">Our Ayurvedic Collection</h2>
          <span className="badge bg-success px-3 py-2 fs-6 rounded-pill">
            {products.length} Products Available
          </span>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-success" role="status"></div>
            <p className="mt-2 text-muted">Fetching live inventory from database...</p>
          </div>
        ) : (
          <div className="products-grid row g-4 justify-content-center">
            {products.map((p) => (
              <div className="col-12 col-sm-6 col-lg-4" key={p.id}>
                <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                  <div className="position-relative">
                    <img
                      src={p.image}
                      className="card-img-top object-fit-cover"
                      alt={p.name}
                      style={{ height: '220px' }}
                    />
                    {p.category && (
                      <span className="position-absolute top-0 end-0 m-3 badge bg-dark bg-opacity-75 rounded-pill">
                        {p.category}
                      </span>
                    )}
                  </div>
                  <div className="productInfo card-body d-flex flex-column p-4">
                    <h5 className="fw-bold text-dark mb-2">{p.name}</h5>
                    <p className="text-muted small flex-grow-1">{p.description || p.desc}</p>
                    
                    <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">
                      <div>
                        <span className="h4 fw-bold text-success mb-0">₹{p.price}</span>
                        <span className="d-block small text-secondary">In Stock ({p.stock || 50})</span>
                      </div>
                      <button
                        className="btn btn-success fw-bold rounded-pill px-4 shadow-sm"
                        onClick={() => handleOpenBuyModal(p)}
                      >
                        🛒 Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* BUY NOW MODAL */}
      {selectedProduct && (
        <div className="modal show d-block bg-dark bg-opacity-75" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content rounded-4 border-0 shadow-lg">
              <div className="modal-header bg-success text-white rounded-top-4">
                <h5 className="modal-title fw-bold">🛍️ Buy {selectedProduct.name}</h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setSelectedProduct(null)}
                ></button>
              </div>

              <div className="modal-body p-4">
                {orderError && <div className="alert alert-danger rounded-3">{orderError}</div>}
                {orderSuccess && <div className="alert alert-success rounded-3">{orderSuccess}</div>}

                <div className="d-flex align-items-center gap-3 mb-4">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="rounded-3 object-fit-cover"
                    style={{ width: '70px', height: '70px' }}
                  />
                  <div>
                    <h6 className="fw-bold mb-1">{selectedProduct.name}</h6>
                    <span className="text-success fw-bold h5">₹{selectedProduct.price}</span>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    max={selectedProduct.stock || 10}
                    className="form-control form-control-lg"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Shipping Address</label>
                  <textarea
                    className="form-control"
                    rows="2"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter your delivery address"
                  ></textarea>
                </div>

                <div className="d-flex justify-content-between align-items-center p-3 bg-light rounded-3 my-3">
                  <span className="fw-bold">Total Payment:</span>
                  <span className="h4 fw-bold text-success mb-0">₹{selectedProduct.price * quantity}</span>
                </div>
              </div>

              <div className="modal-footer border-0 p-4 pt-0">
                <button
                  type="button"
                  className="btn btn-secondary rounded-pill px-4"
                  onClick={() => setSelectedProduct(null)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-success rounded-pill px-4 fw-bold"
                  onClick={handleConfirmPurchase}
                  disabled={orderLoading}
                >
                  {orderLoading ? (
                    <span>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Processing Order...
                    </span>
                  ) : (
                    'Confirm & Buy'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Product;
