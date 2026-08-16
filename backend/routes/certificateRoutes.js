const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { getMyCertificates, getCertificateById } = require('../controllers/certificateController');
const router = express.Router();

router.get('/me', protect, getMyCertificates);
router.get('/:id', protect, getCertificateById);

module.exports = router;
