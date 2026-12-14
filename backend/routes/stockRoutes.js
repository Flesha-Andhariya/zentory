const { verifyToken } = require('../middleware/authMiddleware');
const express = require('express');
const router = express.Router();

const {
    addStockEntry,
    getStockHistory,
    getStockReport
} = require('../controllers/stockController');

// Add Stock IN / OUT
router.post(
    '/',
    verifyToken,
    addStockEntry
);

// Get Stock History
router.get(
    '/history',
    verifyToken,
    getStockHistory
);

// Get Stock Report
router.get(
    '/report',
    verifyToken,
    getStockReport
);

module.exports = router;
