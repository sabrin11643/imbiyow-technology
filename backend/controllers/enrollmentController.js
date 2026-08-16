const Enrollment = require('../models/Enrollment');
const Payment = require('../models/Payment');

const createEnrollment = async (req, res) => {
  const { courseId, paymentId } = req.body;

  const payment = await Payment.findById(paymentId);
  if (!payment) return res.status(404).json({ message: 'Payment not found' });
  if (payment.studentId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Payment does not belong to this user' });
  }

  const existing = await Enrollment.findOne({ studentId: req.user._id, courseId });
  if (existing) return res.status(400).json({ message: 'Already enrolled' });

  const enrollment = await Enrollment.create({
    studentId: req.user._id,
    courseId,
    paymentStatus: payment.status === 'verified' ? 'approved' : 'pending',
  });

  res.status(201).json(enrollment);
};

const getMyEnrollments = async (req, res) => {
  const enrollments = await Enrollment.find({ studentId: req.user._id }).populate('courseId');
  res.json(enrollments);
};

const getEnrollments = async (req, res) => {
  const enrollments = await Enrollment.find().populate('studentId courseId');
  res.json(enrollments);
};

const updateEnrollmentStatus = async (req, res) => {
  const enrollment = await Enrollment.findById(req.params.id);
  if (!enrollment) return res.status(404).json({ message: 'Enrollment not found' });
  const { paymentStatus } = req.body;
  enrollment.paymentStatus = paymentStatus ?? enrollment.paymentStatus;
  const updated = await enrollment.save();
  res.json(updated);
};

module.exports = { createEnrollment, getMyEnrollments, getEnrollments, updateEnrollmentStatus };
