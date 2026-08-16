const bcrypt = require('bcryptjs');
const User = require('../models/User');

const getUsers = async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
};

const getUserById = async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
};

const getMyProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
};

const updateUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) return res.status(404).json({ message: 'User not found' });

  const { fullName, email, password } = req.body;
  user.fullName = fullName ?? user.fullName;
  user.email = email ?? user.email;
  if (password) {
    user.password = await bcrypt.hash(password, 10);
  }
  const updated = await user.save();
  res.json({
    _id: updated._id,
    fullName: updated.fullName,
    email: updated.email,
    role: updated.role,
  });
};

const updateUserRole = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  const { role } = req.body;
  if (!['admin', 'student'].includes(role)) {
    return res.status(400).json({ message: 'Invalid role' });
  }
  user.role = role;
  await user.save();
  res.json({ message: 'User role updated' });
};

const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  await user.remove();
  res.json({ message: 'User deleted' });
};

module.exports = { getUsers, getUserById, getMyProfile, updateUserProfile, updateUserRole, deleteUser };
