
const db = require('../config/db');

// Get All Users
const getUsers = (req, res) => {
    const sql = `
        SELECT id, name, email, role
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
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
        return res.status(400).json({
            message: 'Name, email, password and role are required'
        });
    }

    if (!['admin', 'supervisor'].includes(role)) {
        return res.status(400).json({
            message: 'Role must be admin or supervisor'
        });
    }

    const bcrypt = require('bcryptjs');

    bcrypt.hash(password, 10, (err, hashedPassword) => {
        if (err) {
            return res.status(500).json({
                message: 'Password hashing failed'
            });
        }

        const sql = `
            INSERT INTO users (name, email, password, role)
            VALUES (?, ?, ?, ?)
        `;

        db.query(sql, [name, email, hashedPassword, role],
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
    const { name, email, role } = req.body;

    if (!name || !email || !role) {
        return res.status(400).json({
            message: 'Name, email and role are required'
        });
    }

    if (!['admin', 'supervisor'].includes(role)) {
        return res.status(400).json({
            message: 'Role must be admin or supervisor'
        });
    }

    const sql = `
        UPDATE users
        SET name = ?, email = ?, role = ?
        WHERE id = ?
    `;

    db.query(sql, [name, email, role, id], (err, result) => {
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
