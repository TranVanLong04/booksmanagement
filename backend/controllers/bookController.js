const { randomUUID } = require('crypto');
const { pool } = require('../config/db');

const getBooks = (req, res) => {
  const search = req.query.q || '';
  const value = `%${search}%`;
  const query = `SELECT id, image, nameProduct AS title, description, stock AS quantity, covertType AS category, publishYear, pages, language, publisher AS author, publishingCompany FROM products WHERE nameProduct LIKE ? OR description LIKE ? OR publisher LIKE ? OR publishingCompany LIKE ? ORDER BY createdAt DESC`;

  pool.query(query, [value, value, value, value], (err, books) => {
    if (err) return res.status(500).json({ message: 'Server error' });
    res.json(books);
  });
};

const getBookById = (req, res) => {
  const { id } = req.params;
  pool.query(
    'SELECT id, image, nameProduct AS title, description, stock AS quantity, covertType AS category, publishYear, pages, language, publisher AS author, publishingCompany FROM products WHERE id = ?',
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      if (results.length === 0) return res.status(404).json({ message: 'Book not found' });
      res.json(results[0]);
    }
  );
};

const createBook = (req, res) => {
  const {
    title,
    author,
    category,
    quantity,
    description,
    publishYear,
    pages,
    language,
    publishingCompany,
  } = req.body;
  const image = req.file ? `uploads/imagesProducts/${req.file.filename}` : '';

  if (!title || !author || !category || quantity == null) {
    return res.status(400).json({ message: 'Title, author, category and quantity are required' });
  }

  pool.query(
    'INSERT INTO products (id, image, nameProduct, description, stock, covertType, publishYear, pages, language, publisher, publishingCompany, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())',
    [randomUUID(), image || '', title, description || '', quantity, category, publishYear || null, pages || null, language || '', author || '', publishingCompany || ''],
    (err) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      res.status(201).json({ message: 'Book created successfully' });
    }
  );
};

const updateBook = (req, res) => {
  const { id } = req.params;
  const {
    title,
    author,
    category,
    quantity,
    description,
    publishYear,
    pages,
    language,
    publishingCompany,
    image: oldImage,
  } = req.body;

  const image = req.file ? `uploads/imagesProducts/${req.file.filename}` : (oldImage || '');

  pool.query(
    'UPDATE products SET image = ?, nameProduct = ?, description = ?, stock = ?, covertType = ?, publishYear = ?, pages = ?, language = ?, publisher = ?, publishingCompany = ?, updatedAt = NOW() WHERE id = ?',
    [image || '', title, description || '', quantity, category, publishYear || null, pages || null, language || '', author || '', publishingCompany || '', id],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      if (result.affectedRows === 0) return res.status(404).json({ message: 'Book not found' });
      res.json({ message: 'Book updated successfully' });
    }
  );
};

const deleteBook = (req, res) => {
  const { id } = req.params;
  pool.query('DELETE FROM products WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Server error' });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Book not found' });
    res.json({ message: 'Book deleted successfully' });
  });
};

module.exports = { getBooks, getBookById, createBook, updateBook, deleteBook };
