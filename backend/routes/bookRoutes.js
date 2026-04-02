const express = require('express');
const { getBooks, getBookById, createBook, updateBook, deleteBook } = require('../controllers/bookController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.get('/books', getBooks);
router.get('/books/:id', getBookById);
router.post('/books', authMiddleware, adminMiddleware, upload.single('imageFile'), createBook);
router.put('/books/:id', authMiddleware, adminMiddleware, upload.single('imageFile'), updateBook);
router.delete('/books/:id', authMiddleware, adminMiddleware, deleteBook);

module.exports = router;
