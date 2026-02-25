const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// database setup
const DB_FILE = path.join(__dirname, 'web_03mc.db');
const db = new sqlite3.Database(DB_FILE, (err) => {
  if (err) {
    console.error('Could not connect to database', err);
  } else {
    console.log('Connected to SQLite database');
  }
});

// create table if not exists
const createTableSql = `
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  price REAL DEFAULT 0
);
`;
db.run(createTableSql, (err) => {
  if (err) {
    console.error('Error creating table', err);
  }
});

// routes

// get all products
app.get('/products', (req, res) => {
  db.all('SELECT * FROM products', (err, rows) => {
    if (err) {
      console.error('Error querying products', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// create new product
app.post('/products', (req, res) => {
  const { name, price } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }
  const sql = 'INSERT INTO products (name, price) VALUES (?, ?)';
  db.run(sql, [name, price || 0], function (err) {
    if (err) {
      console.error('Error inserting product', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json({ id: this.lastID, name, price: price || 0 });
  });
});

// delete a product by id
app.delete('/products/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM products WHERE id = ?';
  db.run(sql, id, function (err) {
    if (err) {
      console.error('Error deleting product', err);
      return res.status(500).json({ error: 'Database error' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ deletedId: id });
  });
});

// fallback route to serve index
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
