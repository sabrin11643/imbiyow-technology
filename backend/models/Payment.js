const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
  courseId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Course' },
  amount: { type: Number, required: true },
  method: { type: String, enum: ['EVC', 'Waafi', 'Premier'], required: true },
  status: { type: String, enum: ['pending', 'verified', 'failed'], default: 'pending' },
  phone: { type: String, required: true },
  transactionId: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Payment', paymentSchema);
