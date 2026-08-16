const Lesson = require('../models/Lesson');

const createLesson = async (req, res) => {
  const { sectionId, title, youtubeUrl, description, order } = req.body;
  const lesson = await Lesson.create({ sectionId, title, youtubeUrl, description, order });
  res.status(201).json(lesson);
};

const getLessonsBySection = async (req, res) => {
  const lessons = await Lesson.find({ sectionId: req.params.sectionId }).sort('order');
  res.json(lessons);
};

const updateLesson = async (req, res) => {
  const lesson = await Lesson.findById(req.params.id);
  if (!lesson) return res.status(404).json({ message: 'Lesson not found' });
  const { title, youtubeUrl, description, order } = req.body;
  lesson.title = title ?? lesson.title;
  lesson.youtubeUrl = youtubeUrl ?? lesson.youtubeUrl;
  lesson.description = description ?? lesson.description;
  lesson.order = order ?? lesson.order;
  const updated = await lesson.save();
  res.json(updated);
};

const deleteLesson = async (req, res) => {
  const lesson = await Lesson.findById(req.params.id);
  if (!lesson) return res.status(404).json({ message: 'Lesson not found' });
  await lesson.remove();
  res.json({ message: 'Lesson deleted' });
};

module.exports = { createLesson, getLessonsBySection, updateLesson, deleteLesson };
