const Course = require("../model/courseModel");

// Create a new course
exports.createCourse = async (req, res) => {
  try {
    const { id, name, description } = req.body;
    if (!id || !name) {
      return res.status(400).json({ message: "id and name are required" });
    }
    const newCourse = new Course({ id, name, description });
    await newCourse.save();
    res.status(201).json({ message: "Course created", course: newCourse });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Course with this id already exists" });
    }
    res.status(500).json({ message: "Error creating course", error: err.message });
  }
};

// Get all courses
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving courses", error: err.message });
  }
};

// Get a course by ID
exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findOne({ id: req.params.id });
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json(course);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving course", error: err.message });
  }
};

// Update a course
exports.updateCourse = async (req, res) => {
  try {
    const { name, description } = req.body;
    const updatedCourse = await Course.findOneAndUpdate(
      { id: req.params.id },
      { name, description },
      { new: true }
    );
    if (!updatedCourse) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json({ message: "Course updated", course: updatedCourse });
  } catch (err) {
    res.status(500).json({ message: "Error updating course", error: err.message });
  }
};

// Delete a course
exports.deleteCourse = async (req, res) => {
  try {
    const deletedCourse = await Course.findOneAndDelete({ id: req.params.id });
    if (!deletedCourse) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json({ message: "Course deleted", course: deletedCourse });
  } catch (err) {
    res.status(500).json({ message: "Error deleting course", error: err.message });
  }
};