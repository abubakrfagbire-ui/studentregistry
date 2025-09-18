const Student = require("../model/studentModel");

// Create new student
exports.createStudent = async (req, res) => {
  try {
    const { id, name, age, courses } = req.body;
    if (!id || !name || !age) {
      return res.status(400).json({ message: "id, name, and age are required" });
    }
    const newStudent = new Student({
      id,
      name,
      age,
      courses: courses || []
    });
    await newStudent.save();
    res.status(201).json({
      message: "Student created successfully",
      student: newStudent
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Student with this id already exists" });
    }
    res.status(500).json({ message: "Error creating student", error: err.message });
  }
};

// Get all students
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving students", error: err.message });
  }
};

// Get student by id
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findOne({ id: req.params.id });
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving student", error: err.message });
  }
};

// Update student (PUT)
exports.updateStudent = async (req, res) => {
  try {
    const { name, age, courses } = req.body;
    const updatedStudent = await Student.findOneAndUpdate(
      { id: req.params.id },
      { name, age, courses: courses || [] },
      { new: true }
    );
    if (!updatedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json({ message: "Student updated", student: updatedStudent });
  } catch (err) {
    res.status(500).json({ message: "Error updating student", error: err.message });
  }
};

// Update student name only (PATCH)
exports.updateStudentName = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }
    const updatedStudent = await Student.findOneAndUpdate(
      { id: req.params.id },
      { name },
      { new: true }
    );
    if (!updatedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json({ message: "Student name updated", student: updatedStudent });
  } catch (err) {
    res.status(500).json({ message: "Error updating student name", error: err.message });
  }
};

// Delete student
exports.deleteStudent = async (req, res) => {
  try {
    const deletedStudent = await Student.findOneAndDelete({ id: req.params.id });
    if (!deletedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json({ message: "Student deleted", student: deletedStudent });
  } catch (err) {
    res.status(500).json({ message: "Error deleting student", error: err.message });
  }
};

// Enroll course for student
exports.enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.body;
    if (!courseId) {
      return res.status(400).json({ message: "courseId is required" });
    }
    const student = await Student.findOne({ id: req.params.id });
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    if (!student.courses.includes(courseId)) {
      student.courses.push(courseId);
      await student.save();
    }
    res.json({ message: "Course enrolled", student });
  } catch (err) {
    res.status(500).json({ message: "Error enrolling course", error: err.message });
  }
};

// Remove course from student
exports.removeCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const student = await Student.findOne({ id: req.params.id });
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    student.courses = student.courses.filter(c => c !== Number(courseId));
    await student.save();
    res.json({ message: "Course removed", student });
  } catch (err) {
    res.status(500).json({ message: "Error removing course", error: err.message });
  }
};