const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');
const {
  getUsers,
  getUserById,
  getMyProfile,
  updateUserProfile,
  updateUserRole,
  deleteUser,
} = require('../controllers/userController');

const router = express.Router();

router.get('/me', protect, getMyProfile);
router.put('/me', protect, updateUserProfile);
router.get('/', protect, adminOnly, getUsers);
router.get('/:id', protect, adminOnly, getUserById);
router.put('/:id/role', protect, adminOnly, updateUserRole);
router.delete('/:id', protect, adminOnly, deleteUser);

module.exports = router;
