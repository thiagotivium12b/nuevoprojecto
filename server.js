const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
  console.log(`>> ${req.method} ${req.url}`, req.body || '');
  next();
});
app.use(express.static(path.join(__dirname, 'public')));

// catch unhandled rejections & exceptions
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled rejection at', promise, 'reason:', reason);
});
process.on('uncaughtException', (err) => {
  console.error('Uncaught exception', err);
});

// database setup
const DB_FILE = path.join(__dirname, 'web_03mc.db');
console.log('Opening SQLite database file at', DB_FILE);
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

// create a personal/custom table (e.g. named "meus_itens" or whatever you like)
const createPersonalSql = `
CREATE TABLE IF NOT EXISTS meus_itens (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  descricao TEXT NOT NULL
);
`;
db.run(createPersonalSql, (err) => {
  if (err) {
    console.error('Error creating personal table', err);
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

// manage "meus_itens" personal table
app.get('/meus_itens', (req, res) => {
  db.all('SELECT * FROM meus_itens', (err, rows) => {
    if (err) {
      console.error('Error querying meus_itens', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

app.post('/meus_itens', (req, res) => {
  const { descricao } = req.body;
  if (!descricao) {
    return res.status(400).json({ error: 'Descricao is required' });
  }
  const sql = 'INSERT INTO meus_itens (descricao) VALUES (?)';
  db.run(sql, [descricao], function (err) {
    if (err) {
      console.error('Error inserting meus_itens', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json({ id: this.lastID, descricao });
  });
});

app.delete('/meus_itens/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM meus_itens WHERE id = ?';
  db.run(sql, id, function (err) {
    if (err) {
      console.error('Error deleting meus_itens', err);
      return res.status(500).json({ error: 'Database error' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json({ deletedId: id });
  });
});

// create new product
app.post('/products', (req, res) => {
  const { name, price } = req.body;
  console.log('received product data:', req.body);
  if (!name) {
    console.warn('Product validation failed - missing name');
    return res.status(400).json({ error: 'Name is required' });
  }
  const parsedPrice = parseFloat(price) || 0;
  const sql = 'INSERT INTO products (name, price) VALUES (?, ?)';
  db.run(sql, [name, parsedPrice], function (err) {
    if (err) {
      console.error('Error inserting product', err);
      return res.status(500).json({ error: 'Database error' });
    }
    console.log('inserted product with id', this.lastID);
    res.json({ id: this.lastID, name, price: parsedPrice });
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
  console.log(`Servidor iniciado em http://localhost:${PORT} (PORT=${PORT})`);
});
