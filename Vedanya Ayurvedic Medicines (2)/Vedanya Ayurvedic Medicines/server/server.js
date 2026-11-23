import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db, { initDb } from './db.js';

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = 'vedanya_ayurveda_secret_key_2026';

app.use(cors());
app.use(express.json());

// Initialize SQLite Database
initDb();

// Middleware: Verify JWT Token
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Authentication required. Please log in.' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Session expired or invalid token. Please log in again.' });
    }
    req.user = user;
    next();
  });
}

// Middleware: Verify Admin Role
function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Administrator privileges required.' });
  }
  next();
}

// ==========================================
// 1. AUTHENTICATION ROUTES (Register & Login)
// ==========================================

// Register User or Admin
app.post('/api/auth/register', async (req, res) => {
  try {
    const { full_name, email, username, phone, role, password } = req.body;

    if (!full_name || !email || !username || !password) {
      return res.status(400).json({ message: 'Full name, email, username, and password are required.' });
    }

    // Check existing email or username
    db.get('SELECT id FROM users WHERE email = ? OR username = ?', [email, username], async (err, row) => {
      if (err) {
        return res.status(500).json({ message: 'Database query error.' });
      }
      if (row) {
        return res.status(400).json({ message: 'User with this email or username already exists.' });
      }

      const userRole = role === 'admin' ? 'admin' : 'user';
      const passwordHash = await bcrypt.hash(password, 10);

      db.run(
        `INSERT INTO users (full_name, email, username, phone, role, password_hash) VALUES (?, ?, ?, ?, ?, ?)`,
        [full_name, email, username, phone || '', userRole, passwordHash],
        function (err2) {
          if (err2) {
            return res.status(500).json({ message: 'Failed to create user account.' });
          }

          const newUser = {
            id: this.lastID,
            full_name,
            email,
            username,
            phone,
            role: userRole
          };

          const token = jwt.sign(newUser, JWT_SECRET, { expiresIn: '7d' });
          return res.status(201).json({
            message: 'Registration successful!',
            token,
            user: newUser
          });
        }
      );
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error during registration.' });
  }
});

// Login (User or Admin)
app.post('/api/auth/login', (req, res) => {
  const { login, password } = req.body;

  if (!login || !password) {
    return res.status(400).json({ message: 'Email/Username and password are required.' });
  }

  db.get(
    'SELECT * FROM users WHERE email = ? OR username = ?',
    [login, login],
    async (err, user) => {
      if (err) {
        return res.status(500).json({ message: 'Database query error.' });
      }
      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials. User not found.' });
      }

      const match = await bcrypt.compare(password, user.password_hash);
      if (!match) {
        return res.status(401).json({ message: 'Invalid credentials. Incorrect password.' });
      }

      const userPayload = {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        username: user.username,
        phone: user.phone,
        role: user.role
      };

      const token = jwt.sign(userPayload, JWT_SECRET, { expiresIn: '7d' });
      return res.json({
        message: 'Login successful!',
        token,
        user: userPayload
      });
    }
  );
});

// Get Current Logged-In User Profile
app.get('/api/auth/me', authenticateToken, (req, res) => {
  db.get('SELECT id, full_name, email, username, phone, role, created_at FROM users WHERE id = ?', [req.user.id], (err, user) => {
    if (err || !user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    return res.json({ user });
  });
});

// List all registered users (for admin overview / verification)
app.get('/api/users', authenticateToken, requireAdmin, (req, res) => {
  db.all('SELECT id, full_name, email, username, phone, role, created_at FROM users ORDER BY id DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Failed to retrieve users.' });
    }
    return res.json({ users: rows });
  });
});

// ==========================================
// 2. PRODUCT MANAGEMENT ROUTES (Admin & Public)
// ==========================================

// Get All Products (Public)
app.get('/api/products', (req, res) => {
  db.all('SELECT * FROM products ORDER BY id DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Failed to fetch products.' });
    }
    return res.json({ products: rows });
  });
});

// Add New Product (Admin Only)
app.post('/api/products', authenticateToken, requireAdmin, (req, res) => {
  const { name, category, price, description, image, stock } = req.body;

  if (!name || !price) {
    return res.status(400).json({ message: 'Product name and price are required.' });
  }

  const defaultImage = 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&auto=format&fit=crop&q=60';

  db.run(
    `INSERT INTO products (name, category, price, description, image, stock) VALUES (?, ?, ?, ?, ?, ?)`,
    [name, category || 'Ayurvedic', parseFloat(price), description || '', image || defaultImage, parseInt(stock) || 50],
    function (err) {
      if (err) {
        return res.status(500).json({ message: 'Failed to add product.' });
      }

      db.get('SELECT * FROM products WHERE id = ?', [this.lastID], (err2, newProduct) => {
        return res.status(201).json({
          message: 'Product added successfully by Admin!',
          product: newProduct
        });
      });
    }
  );
});

// Update Existing Product (Admin Only)
app.put('/api/products/:id', authenticateToken, requireAdmin, (req, res) => {
  const productId = req.params.id;
  const { name, category, price, description, image, stock } = req.body;

  db.run(
    `UPDATE products SET name = ?, category = ?, price = ?, description = ?, image = ?, stock = ? WHERE id = ?`,
    [name, category, parseFloat(price), description, image, parseInt(stock), productId],
    function (err) {
      if (err) {
        return res.status(500).json({ message: 'Failed to update product.' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ message: 'Product not found.' });
      }

      db.get('SELECT * FROM products WHERE id = ?', [productId], (err2, updatedProduct) => {
        return res.json({
          message: 'Product updated successfully!',
          product: updatedProduct
        });
      });
    }
  );
});

// Delete Product (Admin Only)
app.delete('/api/products/:id', authenticateToken, requireAdmin, (req, res) => {
  const productId = req.params.id;

  db.run('DELETE FROM products WHERE id = ?', [productId], function (err) {
    if (err) {
      return res.status(500).json({ message: 'Failed to delete product.' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ message: 'Product not found.' });
    }
    return res.json({ message: 'Product deleted successfully.' });
  });
});

// ==========================================
// 3. E-COMMERCE ORDERS & PURCHASING ROUTES
// ==========================================

// Place Order / Buy Product (User / Customer)
app.post('/api/orders', authenticateToken, (req, res) => {
  const { items, total_amount, shipping_address } = req.body;

  if (!items || items.length === 0 || !total_amount) {
    return res.status(400).json({ message: 'Order items and total amount are required.' });
  }

  const itemsJson = JSON.stringify(items);
  const userId = req.user.id;
  const userName = req.user.full_name;

  db.run(
    `INSERT INTO orders (user_id, user_name, total_amount, status, items_json, shipping_address) VALUES (?, ?, ?, ?, ?, ?)`,
    [userId, userName, parseFloat(total_amount), 'Confirmed', itemsJson, shipping_address || 'Default Delivery Address'],
    function (err) {
      if (err) {
        return res.status(500).json({ message: 'Failed to process purchase order.' });
      }

      db.get('SELECT * FROM orders WHERE id = ?', [this.lastID], (err2, newOrder) => {
        return res.status(201).json({
          message: 'Order placed successfully! Thank you for purchasing Vedanya Ayurvedic products.',
          order: newOrder
        });
      });
    }
  );
});

// Get My Orders (User)
app.get('/api/orders/my-orders', authenticateToken, (req, res) => {
  db.all('SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC', [req.user.id], (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Failed to fetch order history.' });
    }
    return res.json({ orders: rows });
  });
});

// Get All Customer Orders (Admin Only)
app.get('/api/orders/all', authenticateToken, requireAdmin, (req, res) => {
  db.all('SELECT * FROM orders ORDER BY id DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Failed to fetch customer orders.' });
    }
    return res.json({ orders: rows });
  });
});

// Server Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', server: 'Vedanya Express API', time: new Date() });
});

app.listen(PORT, () => {
  console.log(`Vedanya Express API Backend running on http://localhost:${PORT}`);
});
