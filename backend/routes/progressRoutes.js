const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { updateProgress, getProgress } = require('../controllers/progressController');
const router = express.Router();

router.post('/', protect, updateProgress);
router.get('/:courseId', protect, getProgress);

module.exports = router;
