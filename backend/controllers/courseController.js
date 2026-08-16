const Course = require('../models/Course');

const createCourse = async (req, res) => {
  const { title, description, thumbnail, price, category, level, isPublished } = req.body;
  const course = await Course.create({ title, description, thumbnail, price, category, level: level?.toLowerCase(), isPublished });
  res.status(201).json(course);
};

const getCourses = async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
};

const getCourseById = async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });
  res.json(course);
};

const updateCourse = async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });

  const { title, description, thumbnail, price, category, level, isPublished } = req.body;
  course.title = title ?? course.title;
  course.description = description ?? course.description;
  course.thumbnail = thumbnail ?? course.thumbnail;
  course.price = price ?? course.price;
  course.category = category ?? course.category;
  course.level = level ? level.toLowerCase() : course.level;
  course.isPublished = isPublished ?? course.isPublished;

  const updatedCourse = await course.save();
  res.json(updatedCourse);
};

const deleteCourse = async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });
  await course.deleteOne();
  res.json({ message: 'Course deleted' });
};

module.exports = { createCourse, getCourses, getCourseById, updateCourse, deleteCourse };
