const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  description: { type: String }
});

const Course = mongoose.model('Course', courseSchema);

module.exports = Course;