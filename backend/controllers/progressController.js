const Progress = require('../models/Progress');

const updateProgress = async (req, res) => {
  const { courseId, lessonId } = req.body;
  let progress = await Progress.findOne({ studentId: req.user._id, courseId });

  if (!progress) {
    progress = await Progress.create({ studentId: req.user._id, courseId, completedLessons: [lessonId], progressPercentage: 0 });
  } else {
    if (!progress.completedLessons.includes(lessonId)) {
      progress.completedLessons.push(lessonId);
    }
  }

  const totalLessons = await require('../models/Lesson').countDocuments({ sectionId: { $in: await require('../models/Section').find({ courseId }).distinct('_id') } });
  progress.progressPercentage = totalLessons > 0 ? Math.round((progress.completedLessons.length / totalLessons) * 100) : 0;
  await progress.save();

  res.json(progress);
};

const getProgress = async (req, res) => {
  const progress = await Progress.findOne({ studentId: req.user._id, courseId: req.params.courseId });
  res.json(progress || { studentId: req.user._id, courseId: req.params.courseId, completedLessons: [], progressPercentage: 0 });
};

module.exports = { updateProgress, getProgress };
