const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { randomUUID } = require('crypto');
const { pool } = require('../config/db');

const register = (req, res) => {
  const { fullName, email, password } = req.body;
  if (!fullName || !email || !password) {
    return res.status(400).json({ message: 'Full name, email and password are required' });
  }

  pool.query('SELECT id FROM users WHERE email = ?', [email], async (err, results) => {
    if (err) return res.status(500).json({ message: 'Server error' });
    if (results.length > 0) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    pool.query(
      'INSERT INTO users (id, fullName, email, password, role, typeLogin, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())',
      [randomUUID(), fullName, email, hashedPassword, 'user', 'email'],
      (insertErr) => {
        if (insertErr) return res.status(500).json({ message: 'Server error' });
        res.status(201).json({ message: 'User registered successfully' });
      }
    );
  });
};

const login = (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  pool.query('SELECT * FROM users WHERE email = ?', [email], async (err, users) => {
    if (err) return res.status(500).json({ message: 'Server error' });
    if (users.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = users[0];
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role, fullName: user.fullName, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ token, user: { id: user.id, name: user.fullName, fullName: user.fullName, email: user.email, role: user.role } });
  });
};

const getUsers = (req, res) => {
  pool.query('SELECT id, fullName, email, role, createdAt FROM users ORDER BY createdAt DESC', (err, users) => {
    if (err) return res.status(500).json({ message: 'Server error' });
    res.json(users);
  });
};

const getProfile = (req, res) => {
  pool.query(
    'SELECT id, avatar, fullName, phone, address, email, role, typeLogin, idStudent, createdAt FROM users WHERE id = ?',
    [req.user.id],
    (err, results) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      if (results.length === 0) return res.status(404).json({ message: 'User not found' });
      res.json(results[0]);
    }
  );
};

const updateProfile = (req, res) => {
  const { fullName, phone, address, idStudent } = req.body;
  pool.query(
    'UPDATE users SET fullName = ?, phone = ?, address = ?, idStudent = ?, updatedAt = NOW() WHERE id = ?',
    [fullName, phone, address, idStudent, req.user.id],
    (err) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      res.json({ message: 'Cập nhật thông tin thành công' });
    }
  );
};

module.exports = { register, login, getUsers, getProfile, updateProfile };
