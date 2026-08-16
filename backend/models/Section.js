const mongoose = require('mongoose');

const sectionSchema = new mongoose.Schema({
  courseId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Course' },
  title: { type: String, required: true },
  order: { type: Number, default: 0 },
});

module.exports = mongoose.model('Section', sectionSchema);
