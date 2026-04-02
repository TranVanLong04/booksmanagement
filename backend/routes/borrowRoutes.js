const express = require('express');
const {
  borrowBook,
  getBorrowHistory,
  requestReturn,
  approveRequest,
  getRequests,
} = require('../controllers/borrowController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/borrow', authMiddleware, borrowBook);
router.get('/borrow/history', authMiddleware, getBorrowHistory);
router.post('/borrow/return-request', authMiddleware, requestReturn);
router.put('/borrow/approve-request', authMiddleware, adminMiddleware, approveRequest);
router.get('/borrow/requests', authMiddleware, adminMiddleware, getRequests);

module.exports = router;
