const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');
const { createSection, getSectionsByCourse, updateSection, deleteSection } = require('../controllers/sectionController');
const router = express.Router();

router.get('/course/:courseId', getSectionsByCourse);
router.post('/', protect, adminOnly, createSection);
router.put('/:id', protect, adminOnly, updateSection);
router.delete('/:id', protect, adminOnly, deleteSection);

module.exports = router;
