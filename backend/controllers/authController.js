
const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Login API
const login = (req, res) => {
    const { email, password } = req.body;
    // Check empty fields
    if (!email || !password) {
        return res.status(400).json({
            message: 'Email and password are required'
        });
    }

    // Find user in database
    const sql = 'SELECT * FROM users WHERE email = ?';
    db.query(sql, [email], async (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Database error'
            });
        }
        if (result.length === 0) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }
        const user = result[0];
        // Check password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );
        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }
        // Create token
        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.status(200).json({
            message: 'Login successful',
            token: token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    });
};

module.exports = { login };