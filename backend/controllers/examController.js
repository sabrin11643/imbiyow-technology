const Exam = require('../models/Exam');
const Certificate = require('../models/Certificate');

const createExam = async (req, res) => {
  const { courseId, questions, passingScore } = req.body;
  const exam = await Exam.create({ courseId, questions, passingScore });
  res.status(201).json(exam);
};

const getExamByCourse = async (req, res) => {
  const exam = await Exam.findOne({ courseId: req.params.courseId });
  if (!exam) return res.status(404).json({ message: 'Exam not found' });
  res.json(exam);
};

const submitExam = async (req, res) => {
  const exam = await Exam.findOne({ courseId: req.params.courseId });
  if (!exam) return res.status(404).json({ message: 'Exam not found' });
  const { answers } = req.body;
  const correctCount = exam.questions.reduce((count, question, index) => {
    return count + (answers[index] === question.correctAnswer ? 1 : 0);
  }, 0);
  const score = Math.round((correctCount / exam.questions.length) * 100);
  const passed = score >= exam.passingScore;

  if (passed) {
    const certificateUrl = `${process.env.CERTIFICATE_BASE_URL || 'https://imbiyow.tech/certificates'}/${req.user._id}/${req.params.courseId}`;
    await Certificate.findOneAndUpdate(
      { studentId: req.user._id, courseId: req.params.courseId },
      { studentId: req.user._id, courseId: req.params.courseId, certificateUrl, issuedAt: new Date() },
      { upsert: true, new: true }
    );
  }

  res.json({ total: exam.questions.length, correct: correctCount, score, passed });
};

module.exports = { createExam, getExamByCourse, submitExam };
