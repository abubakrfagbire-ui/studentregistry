const express = require('express');
const router = express.Router();
const studentController = require('../controller/studentController');

// Create a new student
router.post('/students', studentController.createStudent);

// Get all students
router.get('/students', studentController.getAllStudents);

// Get a student by ID
router.get('/students/:id', studentController.getStudentById);

// Update a student (full update)
router.put('/students/:id', studentController.updateStudent);

// Update only the student's name (partial update)
router.patch('/students/:id', studentController.updateStudentName);

// Delete a student
router.delete('/students/:id', studentController.deleteStudent);

// Enroll a student in a course
router.post('/students/:id/courses', studentController.enrollCourse);

// Remove a course from a student
router.delete('/students/:id/courses/:courseId', studentController.removeCourse);

module.exports = router;