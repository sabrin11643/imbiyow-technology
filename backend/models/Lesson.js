const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  sectionId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Section' },
  title: { type: String, required: true },
  youtubeUrl: { type: String, required: true },
  description: { type: String },
  order: { type: Number, default: 0 },
});

module.exports = mongoose.model('Lesson', lessonSchema);
