const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

// Protect routes
exports.protect = async (req, res, next) => {
    let token;
    if (req.cookies.token) {
        try {
            // Verify token
            token = req.cookies.token;
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            // Get user from the token (excluding password)
            req.user = await User.findById(decoded.id).select('-password');
            next();
        } catch (error) {
            res.status(401).render('login', { error: 'Not authorized, token failed' });
        }
    }
    if (!token) {
        res.status(401).render('login', { error: 'Not authorized, no token' });
    }
};

// Grant access to specific roles
exports.authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).render('login', { error: 'You are not authorized to view this page' });
        }
        next();
    };
};