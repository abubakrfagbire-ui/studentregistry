const authMiddleware = (req, res, next) => {
    const secretKey = req.headers['x-secret-key']; // Or req.query.key
    if (!secretKey || secretKey !== process.env.SECRET_KEY) {
        return res.status(401).json({ error: 'Unauthorised' });
    }
    next();
};

module.exports = authMiddleware;