const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');
const { createEnrollment, getMyEnrollments, getEnrollments, updateEnrollmentStatus } = require('../controllers/enrollmentController');
const router = express.Router();

router.post('/', protect, createEnrollment);
router.get('/me', protect, getMyEnrollments);
router.get('/', protect, adminOnly, getEnrollments);
router.put('/:id', protect, adminOnly, updateEnrollmentStatus);

module.exports = router;
