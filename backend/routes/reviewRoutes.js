const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { createReview, getReviewsByCourse } = require('../controllers/reviewController');
const router = express.Router();

router.post('/', protect, createReview);
router.get('/course/:courseId', getReviewsByCourse);

module.exports = router;
