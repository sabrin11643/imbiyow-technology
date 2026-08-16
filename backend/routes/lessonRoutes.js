const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');
const { createLesson, getLessonsBySection, updateLesson, deleteLesson } = require('../controllers/lessonController');
const router = express.Router();

router.get('/section/:sectionId', getLessonsBySection);
router.post('/', protect, adminOnly, createLesson);
router.put('/:id', protect, adminOnly, updateLesson);
router.delete('/:id', protect, adminOnly, deleteLesson);

module.exports = router;
