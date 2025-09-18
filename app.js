require('dotenv').config();
const express = require('express');
const app = express();

const studentRoutes = require('./routes/student');
const coursesRoutes = require('./routes/courses');
const loggingMiddleware = require('./middleware/logging');
const validationMiddleware = require('./middleware/validation');
const authMiddleware = require('./middleware/auth');
const connectDB = require('./config/connectDB');

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(loggingMiddleware); // Optional: logs requests
app.use(validationMiddleware);

// Protect /api routes with authentication
app.use('/api', authMiddleware, studentRoutes);
app.use('/api', authMiddleware, coursesRoutes);

// Custom key-check middleware for /api/courses GET
function checkey(req, res, next) {
    if (req.query.key === 'devcent123') {
        next();
    } else {
        res.status(401).json({ error: "unauthorised" });
    }
}

// Example protected GET route for /api/courses
app.get('/api/courses', checkey, (req, res) => {
    res.json({ course: "economics" });
});

// Check for PORT in .env
const PORT = process.env.PORT;
if (!PORT) {
    throw new Error('PORT is missing in .env file');
}

// Start server
app.listen(PORT, () => {
    console.log(`${process.env.APP_NAME} is running on port ${PORT}`);
});