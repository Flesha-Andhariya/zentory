const jwt = require('jsonwebtoken');

// Verify Token
const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: 'Access denied. Token required.'
        });
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
        return res.status(401).json({
            message: 'Access denied. Token required.'
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();
    } catch (error) {
        console.log('JWT Error:', error.message);

        return res.status(401).json({
            message: 'Invalid or expired token'
        });
    }
};
// Check User Role
const checkRole = (role) => {
    return (req, res, next) => {
        if (req.user.role !== role) {
            return res.status(403).json({
                message: 'Access forbidden. You do not have permission.'
            });
        }
        next();
    };
};
module.exports = { verifyToken, checkRole };