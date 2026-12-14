const express = require('express');
const router = express.Router();

const {
    getUsers,
    addUser,
    updateUser,
    deleteUser
} = require('../controllers/userController');

const { verifyToken, checkRole } = require('../middleware/authMiddleware');

// Get All Users (Admin Only)
router.get(
    '/',
    verifyToken,
    checkRole('admin'),
    getUsers
);

// Add New User (Admin Only)
router.post(
    '/',
    verifyToken,
    checkRole('admin'),
    addUser
);

// Update User (Admin Only)
router.put(
    '/:id',
    verifyToken,
    checkRole('admin'),
    updateUser
);

// Delete User (Admin Only)
router.delete(
    '/:id',
    verifyToken,
    checkRole('admin'),
    deleteUser
);

module.exports = router;