const basicAuth = require('express-basic-auth');
// Basic Auth Middleware
 const  authMiddleware =(
    basicAuth({
        users: {admin : 'admin123', instructor : 'devcent2025'},
        challenge: true,
        unauthorizedResponse: (req) => req.auth ? 'Credentials rejected' : 'No credentials provided'
    })
 )
module.exports = authMiddleware;