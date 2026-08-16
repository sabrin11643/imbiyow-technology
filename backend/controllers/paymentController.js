const Payment = require('../models/Payment');

const createPayment = async (req, res) => {
  const { courseId, amount, method, transactionId, phone } = req.body;
  const payment = await Payment.create({
    studentId: req.user._id,
    courseId,
    amount,
    method,
    transactionId,
    phone,
    status: 'pending',
  });
  res.status(201).json(payment);
};

const getMyPayments = async (req, res) => {
  const payments = await Payment.find({ studentId: req.user._id }).populate('courseId');
  res.json(payments);
};

const getPayments = async (req, res) => {
  const payments = await Payment.find().populate('studentId courseId');
  res.json(payments);
};

const updatePaymentStatus = async (req, res) => {
  const payment = await Payment.findById(req.params.id);
  if (!payment) return res.status(404).json({ message: 'Payment not found' });
  const { status } = req.body;
  payment.status = status ?? payment.status;
  const updated = await payment.save();
  res.json(updated);
};

module.exports = { createPayment, getMyPayments, getPayments, updatePaymentStatus };
