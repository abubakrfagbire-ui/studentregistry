const loggingMiddleware = (req, res, next) => {
    const start = Date.now();
    console.log(`${req.method} ${req.url} [START]`);

    res.on('finish', () => {
        const duration = Date.now() - start;
        console.log(`${req.method} ${req.url} [END] - ${duration}ms`);
    });

    next(); // Ensure next() is called to pass control to the next middleware/route
};

module.exports = loggingMiddleware;