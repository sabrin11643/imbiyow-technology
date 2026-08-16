const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');
const { createExam, getExamByCourse, submitExam } = require('../controllers/examController');
const router = express.Router();

router.post('/', protect, adminOnly, createExam);
router.get('/course/:courseId', protect, getExamByCourse);
router.post('/course/:courseId/submit', protect, submitExam);

module.exports = router;
