const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');
const { createPayment, getMyPayments, getPayments, updatePaymentStatus } = require('../controllers/paymentController');
const router = express.Router();

router.post('/', protect, createPayment);
router.get('/me', protect, getMyPayments);
router.get('/', protect, adminOnly, getPayments);
router.put('/:id', protect, adminOnly, updatePaymentStatus);

module.exports = router;
