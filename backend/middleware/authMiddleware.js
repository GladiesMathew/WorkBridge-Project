const jwt = require('jsonwebtoken');
const User = require('../models/User');

// VERIFY USER TOKEN
const authMiddleware = async (req, res, next) => {
    try {
        // Get token from request header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: "Access denied. Token required"
            });
        }

        // Extract token
        const token = authHeader.split(' ')[1];

        // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Check whether user still exists
        const user = await User.findById(decoded.id).select('-password');

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }
         
        // Check whether user is blocked
if (user.isBlocked) {
    return res.status(403).json({
        message: "Your account has been blocked by admin"
    });
}

        // Store user details in request
        req.user = {
            id: user._id.toString(),
            role: user.role
        };

        // Continue to next middleware/controller
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};


// CHECK USER ROLE
const roleMiddleware = (...roles) => {
    return (req, res, next) => {

        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                message: "You are not authorized"
            });
        }

        next();
    };
};


module.exports = {
    authMiddleware,
    roleMiddleware
};
