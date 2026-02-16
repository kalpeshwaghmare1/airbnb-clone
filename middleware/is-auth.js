const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        // If asking for a page, verify if it's protected. 
        // This middleware should only be applied to protected routes or we handle public ones?
        // Based on app.js use, usually applied to protect routes.
        // If not logged in, redirect to login.
        return res.redirect('/login');
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // { userId: ..., email: ..., firstName: ... }
        req.isLoggedIn = true;
        next();
    } catch (err) {
        console.log("JWT Verification failed:", err.message);
        res.clearCookie('token');
        return res.redirect('/login');
    }
};
