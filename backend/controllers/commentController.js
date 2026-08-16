const Comment = require('../models/Comment');

const createComment = async (req, res) => {
  const { courseId, lessonId, text } = req.body;
  const comment = await Comment.create({ userId: req.user._id, courseId, lessonId, text });
  res.status(201).json(comment);
};

const getCommentsByCourse = async (req, res) => {
  const comments = await Comment.find({ courseId: req.params.courseId }).populate('userId', 'fullName');
  res.json(comments);
};

const deleteComment = async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) return res.status(404).json({ message: 'Comment not found' });
  if (comment.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized to delete this comment' });
  }
  await comment.remove();
  res.json({ message: 'Comment deleted' });
};

module.exports = { createComment, getCommentsByCourse, deleteComment };
