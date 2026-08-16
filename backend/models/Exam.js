const mongoose = require('mongoose');

const examQuestionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: String, required: true },
});

const examSchema = new mongoose.Schema({
  courseId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Course' },
  questions: [examQuestionSchema],
  passingScore: { type: Number, required: true, default: 70 },
});

module.exports = mongoose.model('Exam', examSchema);
