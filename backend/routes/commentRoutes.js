const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { createComment, getCommentsByCourse, deleteComment } = require('../controllers/commentController');
const router = express.Router();

router.post('/', protect, createComment);
router.get('/course/:courseId', getCommentsByCourse);
router.delete('/:id', protect, deleteComment);

module.exports = router;
