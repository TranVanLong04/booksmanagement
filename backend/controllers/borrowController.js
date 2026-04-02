const { randomUUID } = require('crypto');
const { pool } = require('../config/db');

const borrowBook = (req, res) => {
  const { book_id } = req.body;
  const userId = req.user.id;
  const fullName = req.user.fullName || '';
  const email = req.user.email || '';
  if (!book_id) {
    return res.status(400).json({ message: 'Book ID is required' });
  }

  pool.query('SELECT * FROM products WHERE id = ?', [book_id], (err, books) => {
    if (err) return res.status(500).json({ message: 'Server error' });
    if (books.length === 0) return res.status(404).json({ message: 'Book not found' });
    const book = books[0];
    if (book.stock <= 0) return res.status(400).json({ message: 'No copies available' });

    pool.query(
      'INSERT INTO historybooks (id, userId, fullName, phone, address, bookId, borrowDate, status, quantity, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, NOW(), ?, ?, NOW(), NOW())',
      [randomUUID(), userId, fullName, null, null, book_id, 'pending', 1],
      (insertErr) => {
        if (insertErr) return res.status(500).json({ message: 'Server error' });
        res.status(201).json({ message: 'Borrow request submitted. Please wait for admin approval.' });
      }
    );
  });
};

const getBorrowHistory = (req, res) => {
  const userId = req.user.id;
  const isAdmin = req.user.role === 'admin';
  const query = `SELECT h.id, h.userId, h.bookId, p.nameProduct AS title, p.publisher AS author, h.borrowDate, h.returnDate, h.status, h.quantity, h.fullName AS user_name
    FROM historybooks h
    JOIN products p ON p.id = h.bookId
    ${isAdmin ? '' : 'WHERE h.userId = ?'}
    ORDER BY h.createdAt DESC`;
  const params = isAdmin ? [] : [userId];

  pool.query(query, params, (err, rows) => {
    if (err) return res.status(500).json({ message: 'Server error' });
    res.json(rows);
  });
};

const requestReturn = (req, res) => {
  const { borrow_id } = req.body;
  const userId = req.user.id;
  if (!borrow_id) return res.status(400).json({ message: 'Borrow record ID is required' });

  pool.query(
    'SELECT * FROM historybooks WHERE id = ? AND userId = ? AND status = ?',
    [borrow_id, userId, 'success'],
    (err, results) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      if (results.length === 0) return res.status(404).json({ message: 'Borrow record not found or cannot request return' });
      pool.query('UPDATE historybooks SET status = ?, updatedAt = NOW() WHERE id = ?', ['return_requested', borrow_id], (updateErr) => {
        if (updateErr) {
          // Fallback for older database schemas that do not support return_requested
          return pool.query('UPDATE historybooks SET status = ?, returnDate = NOW(), updatedAt = NOW() WHERE id = ?', ['cancel', borrow_id], (fallbackErr) => {
            if (fallbackErr) return res.status(500).json({ message: 'Server error' });
            res.json({ message: 'Sách đã được đánh dấu trả (fallback).' });
          });
        }
        res.json({ message: 'Yêu cầu trả sách đã được gửi đến admin' });
      });
    }
  );
};

const approveRequest = (req, res) => {
  const { borrow_id } = req.body;
  if (!borrow_id) return res.status(400).json({ message: 'Borrow record ID is required' });

  pool.query(
    'SELECT * FROM historybooks WHERE id = ? AND status IN (?, ?, ?)',
    [borrow_id, 'pending', 'return_requested', 'success'],
    (err, records) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      if (records.length === 0) return res.status(404).json({ message: 'Request not found' });
      const record = records[0];
      if (record.status === 'pending' || record.status === '') {
        pool.query(
          'UPDATE historybooks SET status = ?, updatedAt = NOW() WHERE id = ?',
          ['success', borrow_id],
          (updateErr) => {
            if (updateErr) return res.status(500).json({ message: 'Server error' });
            pool.query('UPDATE products SET stock = stock - 1 WHERE id = ?', [record.bookId]);
            res.json({ message: 'Yêu cầu mượn đã được duyệt' });
          }
        );
      } else if (record.status === 'return_requested' || record.status === 'success') {
        pool.query(
          'UPDATE historybooks SET status = ?, returnDate = NOW(), updatedAt = NOW() WHERE id = ?',
          ['cancel', borrow_id],
          (updateErr) => {
            if (updateErr) return res.status(500).json({ message: 'Server error' });
            pool.query('UPDATE products SET stock = stock + 1 WHERE id = ?', [record.bookId]);
            res.json({ message: 'Trả sách đã được xác nhận' });
          }
        );
      } else {
        res.status(400).json({ message: 'Trạng thái yêu cầu không hợp lệ' });
      }
    }
  );
};

const getRequests = (req, res) => {
  pool.query(
    `SELECT h.id, h.userId, h.bookId, h.borrowDate, h.returnDate, h.status, h.quantity, h.fullName AS user_name, p.nameProduct AS book_title
      FROM historybooks h
      JOIN users u ON u.id = h.userId
      JOIN products p ON p.id = h.bookId
      WHERE h.status IN (?, ?, ?, ?)
      ORDER BY h.createdAt DESC`,
    ['pending', 'return_requested', 'success', ''],
    (err, rows) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      res.json(rows);
    }
  );
};

module.exports = { borrowBook, getBorrowHistory, requestReturn, approveRequest, getRequests };
