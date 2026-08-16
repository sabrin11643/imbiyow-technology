const Quiz = require('../models/Quiz');

const createQuiz = async (req, res) => {
  const { courseId, questions } = req.body;
  const quiz = await Quiz.create({ courseId, questions });
  res.status(201).json(quiz);
};

const getQuizByCourse = async (req, res) => {
  const quiz = await Quiz.findOne({ courseId: req.params.courseId });
  if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
  res.json(quiz);
};

const submitQuiz = async (req, res) => {
  const quiz = await Quiz.findOne({ courseId: req.params.courseId });
  if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
  const { answers } = req.body;
  const correctCount = quiz.questions.reduce((count, question, index) => {
    return count + (answers[index] === question.correctAnswer ? 1 : 0);
  }, 0);
  res.json({ total: quiz.questions.length, correct: correctCount, score: Math.round((correctCount / quiz.questions.length) * 100) });
};

module.exports = { createQuiz, getQuizByCourse, submitQuiz };
