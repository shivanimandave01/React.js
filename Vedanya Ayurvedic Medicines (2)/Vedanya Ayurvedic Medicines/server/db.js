import sqlite3 from 'sqlite3';
import bcrypt from 'bcryptjs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, 'vedanya.db');

const verboseSqlite = sqlite3.verbose();
const db = new verboseSqlite.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database at:', dbPath);
  }
});

// Initialize database tables and seed default data
export function initDb() {
  db.serialize(() => {
    // 1. Users Table
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        full_name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        username TEXT UNIQUE NOT NULL,
        phone TEXT,
        role TEXT DEFAULT 'user',
        password_hash TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 2. Products Table
    db.run(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        category TEXT DEFAULT 'Ayurvedic',
        price REAL NOT NULL,
        description TEXT,
        image TEXT,
        stock INTEGER DEFAULT 50,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 3. Orders Table
    db.run(`
      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        user_name TEXT,
        total_amount REAL NOT NULL,
        status TEXT DEFAULT 'Processing',
        items_json TEXT NOT NULL,
        shipping_address TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Seed Default Admin and User if users table is empty
    db.get('SELECT COUNT(*) AS count FROM users', async (err, row) => {
      if (err) return console.error('Error checking users:', err);
      if (row.count === 0) {
        const adminHash = await bcrypt.hash('admin123', 10);
        const userHash = await bcrypt.hash('user123', 10);

        db.run(
          `INSERT INTO users (full_name, email, username, phone, role, password_hash) VALUES (?, ?, ?, ?, ?, ?)`,
          ['System Admin', 'admin@vedanya.com', 'admin', '+91 9876543210', 'admin', adminHash]
        );

        db.run(
          `INSERT INTO users (full_name, email, username, phone, role, password_hash) VALUES (?, ?, ?, ?, ?, ?)`,
          ['Vedanya Customer', 'user@vedanya.com', 'customer', '+91 9123456789', 'user', userHash]
        );

        console.log('Seed users created successfully (Admin & Customer).');
      }
    });

    // Seed Default Products if products table is empty
    db.get('SELECT COUNT(*) AS count FROM products', (err, row) => {
      if (err) return console.error('Error checking products:', err);
      if (row.count === 0) {
        const initialProducts = [
          {
            name: 'Pure Organic Vedanya Honey',
            category: 'Honey & Tonics',
            price: 499,
            description: '100% Raw, unfiltered multiflora forest honey harvested naturally without added sugar or preservatives.',
            image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&auto=format&fit=crop&q=60',
            stock: 100
          },
          {
            name: 'Vedanya Special Chyawanprash',
            category: 'Immunity Boosters',
            price: 650,
            description: 'Traditional Ayurvedic formulation enriched with 45+ organic herbs, Amla, Silver leaf, and Pure Ghee for vitality.',
            image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&auto=format&fit=crop&q=60',
            stock: 75
          },
          {
            name: 'Organic Ashwagandha Churna',
            category: 'Stress & Rejuvenation',
            price: 380,
            description: 'Premium KSM-66 extract powder to reduce stress, improve sleep quality, and enhance physical stamina.',
            image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=60',
            stock: 120
          },
          {
            name: 'Vedanya Herbal Triphala Juice (1L)',
            category: 'Digestive Health',
            price: 299,
            description: 'Pure cold-pressed juice of Amla, Haritaki, and Bibhitaki for natural digestion support and body detox.',
            image: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=600&auto=format&fit=crop&q=60',
            stock: 90
          },
          {
            name: 'Brahmi & Shankhpushpi Syrup',
            category: 'Brain & Memory',
            price: 420,
            description: 'Nootropic herbal syrup designed to enhance memory concentration, calm mind anxiety, and boost mental clarity.',
            image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=60',
            stock: 60
          },
          {
            name: 'Vedanya Neem & Tulsi Radiance Oil',
            category: 'Skin & Body Care',
            price: 350,
            description: 'Natural antiseptic herbal skin elixir infused with pure neem leaf extracts and organic holy basil.',
            image: 'https://images.unsplash.com/photo-1608248597260-8f9f257a66b1?w=600&auto=format&fit=crop&q=60',
            stock: 85
          }
        ];

        const stmt = db.prepare(`INSERT INTO products (name, category, price, description, image, stock) VALUES (?, ?, ?, ?, ?, ?)`);
        initialProducts.forEach((p) => {
          stmt.run(p.name, p.category, p.price, p.description, p.image, p.stock);
        });
        stmt.finalize();
        console.log('Initial Ayurvedic products seeded into database.');
      }
    });
  });
}

export default db;
