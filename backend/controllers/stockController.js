
const db = require('../config/db');

// Add Stock IN / OUT
const addStockEntry = (req, res) => {
    const { product_id, type, quantity, note } = req.body;
    const user_id = req.user.id;

    // Validate required fields
    if (!product_id || !type || !quantity || quantity <= 0) {
        return res.status(400).json({
            message: 'Product ID, type and valid quantity are required'
        });
    }

    if (!['IN', 'OUT'].includes(type)) {
        return res.status(400).json({
            message: 'Type must be IN or OUT'
        });
    }

    // Start Transaction
    db.beginTransaction((err) => {
        if (err) {
            return res.status(500).json({
                message: 'Transaction failed'
            });
        }

        // Check Product
        const checkSql = 'SELECT quantity FROM products WHERE id = ?';

        db.query(checkSql, [product_id], (err, result) => {
            if (err || result.length === 0) {
                return db.rollback(() => {
                    res.status(err ? 500 : 404).json({
                        message: err ? 'Error checking product' : 'Product not found'
                    });
                });
            }

            let currentQuantity = result[0].quantity;
            let newQuantity;

            if (type === 'IN') {
                newQuantity = currentQuantity + Number(quantity);
            } else {
                if (currentQuantity < quantity) {
                    return db.rollback(() => {
                        res.status(400).json({
                            message: 'Insufficient stock'
                        });
                    });
                }

                newQuantity = currentQuantity - Number(quantity);
            }

            // Update Product Quantity
            const updateSql = 'UPDATE products SET quantity = ? WHERE id = ?';

            db.query(updateSql, [newQuantity, product_id], (err) => {
                if (err) {
                    return db.rollback(() => {
                        res.status(500).json({
                            message: 'Error updating stock'
                        });
                    });
                }

                // Save Stock History
                const historySql = `
                    INSERT INTO stock_history
                    (product_id, user_id, type, quantity, note)
                    VALUES (?, ?, ?, ?, ?)
                `;

                db.query(
                    historySql,
                    [product_id, user_id, type, quantity, note || null],
                    (err, result) => {
                        if (err) {
                            return db.rollback(() => {
                                res.status(500).json({
                                    message: 'Error saving stock history'
                                });
                            });
                        }

                        db.commit((err) => {
                            if (err) {
                                return db.rollback(() => {
                                    res.status(500).json({
                                        message: 'Transaction commit failed'
                                    });
                                });
                            }

                            res.status(200).json({
                                message: `Stock ${type} entry successful`,
                                newQuantity
                            });
                        });
                    }
                );
            });
        });
    });
};

// Get Stock History
const getStockHistory = (req, res) => {
    const sql = `
        SELECT
            sh.id,
            sh.product_id,
            p.product_name,
            sh.user_id,
            u.email,
            u.role,
            sh.type,
            sh.quantity,
            sh.note,
            sh.created_at
        FROM stock_history sh
        JOIN products p ON sh.product_id = p.id
        JOIN users u ON sh.user_id = u.id
        ORDER BY sh.created_at DESC
    `;

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Error fetching stock history'
            });
        }

        res.status(200).json({
            message: 'Stock history fetched successfully',
            data: result
        });
    });
};

// Get Stock Report
const getStockReport = (req, res) => {
    const sql = `
        SELECT
            id,
            product_name,
            category,
            quantity,
            price,
            (quantity * price) AS total_value
        FROM products
        ORDER BY product_name ASC
    `;

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Error fetching stock report'
            });
        }

        res.status(200).json({
            message: 'Stock report fetched successfully',
            data: result
        });
    });
};

module.exports = {
    addStockEntry,
    getStockHistory,
    getStockReport
};