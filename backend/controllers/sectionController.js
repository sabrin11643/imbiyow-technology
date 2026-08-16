const Section = require('../models/Section');

const createSection = async (req, res) => {
  const { courseId, title, order } = req.body;
  const section = await Section.create({ courseId, title, order });
  res.status(201).json(section);
};

const getSectionsByCourse = async (req, res) => {
  const sections = await Section.find({ courseId: req.params.courseId }).sort('order');
  res.json(sections);
};

const updateSection = async (req, res) => {
  const section = await Section.findById(req.params.id);
  if (!section) return res.status(404).json({ message: 'Section not found' });
  const { title, order } = req.body;
  section.title = title ?? section.title;
  section.order = order ?? section.order;
  const updated = await section.save();
  res.json(updated);
};

const deleteSection = async (req, res) => {
  const section = await Section.findById(req.params.id);
  if (!section) return res.status(404).json({ message: 'Section not found' });
  await section.remove();
  res.json({ message: 'Section deleted' });
};

module.exports = { createSection, getSectionsByCourse, updateSection, deleteSection };
