import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ScrollToTop from "./ScrollToTop";

import Nav from './Nav.jsx';
import Hero from './homebody.jsx';
import Footer from './footer.jsx';
import About from './about.jsx';
import HoneyInfo from './vedanyaHoney.jsx';
import Product from './product.jsx';
import Contacts from './contact.jsx';

import Login from './Login.jsx';
import Register from './Register.jsx';
import AdminDashboard from './AdminDashboard.jsx';
import UserDashboard from './UserDashboard.jsx';
import { getStoredUser } from './api.js';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './index.css';

function MainApp() {
  const [currentUser, setCurrentUser] = useState(getStoredUser());

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Nav currentUser={currentUser} onLogout={handleLogout} />
      
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/vedanyaHoney" element={<HoneyInfo />} />
        <Route path="/product" element={<Product />} />
        <Route path="/contact" element={<Contacts />} />

        {/* Auth & Role Routes */}
        <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} />} />
        <Route path="/register" element={<Register onLoginSuccess={handleLoginSuccess} />} />
        <Route
          path="/admin"
          element={
            currentUser?.role === 'admin' ? (
              <AdminDashboard />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/profile"
          element={
            currentUser ? (
              <UserDashboard />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MainApp />
  </React.StrictMode>
);