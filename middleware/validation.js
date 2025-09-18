const validationMiddleware = (req, res, next) => {
    if (req.path.startsWith('/api/students') && req.method === 'POST') {
        const { name, age } = req.body;
        if (!name || !age) {
            return res.status(400).json({ error: 'Name and age are required' });
        }
    }
    if (req.path.startsWith('/api/students/courses') && req.method === 'POST') {
        const { courseId } = req.body;
        if (!courseId) {
            return res.status(400).json({ error: 'Course ID is required' });
        }
    }
    next();
};

module.exports = validationMiddleware;