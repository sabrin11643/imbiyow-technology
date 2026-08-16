const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');
const { createQuiz, getQuizByCourse, submitQuiz } = require('../controllers/quizController');
const router = express.Router();

router.post('/', protect, adminOnly, createQuiz);
router.get('/course/:courseId', protect, getQuizByCourse);
router.post('/course/:courseId/submit', protect, submitQuiz);

module.exports = router;
