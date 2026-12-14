const db = require('../config/db');

// Get All Users
const getUsers = (req, res) => {
    const sql = `
        SELECT id, email, role
        FROM users
        ORDER BY id DESC
    `;

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Error fetching users'
            });
        }

        res.status(200).json({
            message: 'Users fetched successfully',
            data: result
        });
    });
};

// Add New User
const addUser = (req, res) => {
    const { email, password, role } = req.body;

    // Validate Required Fields
    if (!email || !password || !role) {
        return res.status(400).json({
            message: 'Email, password and role are required'
        });
    }

    // Validate Role
    if (!['admin', 'supervisor'].includes(role)) {
        return res.status(400).json({
            message: 'Role must be admin or supervisor'
        });
    }

    // Hash Password
    const bcrypt = require('bcryptjs');

    bcrypt.hash(password, 10, (err, hashedPassword) => {
        if (err) {
            return res.status(500).json({
                message: 'Password hashing failed'
            });
        }

        const sql = `
            INSERT INTO users (email, password, role)
            VALUES (?, ?, ?)
        `;

        db.query(
            sql,
            [email, hashedPassword, role],
            (err, result) => {
                if (err) {
                    return res.status(500).json({
                        message: 'Error creating user. Email may already exist.'
                    });
                }

                res.status(201).json({
                    message: 'User created successfully',
                    userId: result.insertId
                });
            }
        );
    });
};

// Update User
const updateUser = (req, res) => {
    const { id } = req.params;
    const { email, role } = req.body;

    if (!email || !role) {
        return res.status(400).json({
            message: 'Email and role are required'
        });
    }

    if (!['admin', 'supervisor'].includes(role)) {
        return res.status(400).json({
            message: 'Role must be admin or supervisor'
        });
    }

    const sql = `
        UPDATE users
        SET email = ?, role = ?
        WHERE id = ?
    `;

    db.query(sql, [email, role, id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Error updating user'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            message: 'User updated successfully'
        });
    });
};

// Delete User
const deleteUser = (req, res) => {
    const { id } = req.params;

    // Prevent Admin from deleting own account
    if (Number(id) === req.user.id) {
        return res.status(400).json({
            message: 'You cannot delete your own account'
        });
    }

    const sql = 'DELETE FROM users WHERE id = ?';

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Error deleting user'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            message: 'User deleted successfully'
        });
    });
};

module.exports = {
    getUsers,
    addUser,
    updateUser,
    deleteUser
};