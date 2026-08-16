const Review = require('../models/Review');

const createReview = async (req, res) => {
  const { courseId, rating, comment } = req.body;
  const existing = await Review.findOne({ userId: req.user._id, courseId });
  if (existing) return res.status(400).json({ message: 'Review already submitted' });

  const review = await Review.create({ userId: req.user._id, courseId, rating, comment });
  res.status(201).json(review);
};

const getReviewsByCourse = async (req, res) => {
  const reviews = await Review.find({ courseId: req.params.courseId }).populate('userId', 'fullName');
  res.json(reviews);
};

module.exports = { createReview, getReviewsByCourse };
