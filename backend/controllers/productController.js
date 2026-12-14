const db = require('../config/db');

// Get All Products
const getProducts = (req, res) => {
    const sql = 'SELECT * FROM products';

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Error fetching products',
                error: err.message
            });
        }
        res.status(200).json({
            message: 'Products fetched successfully',
            data: result
        });
    });
};

// Add Product
const addProduct = (req, res) => {
    const {
        product_name,
        category,
        quantity,
        price,
        description
    } = req.body;

    if (!product_name || price === undefined || price === '') {
        return res.status(400).json({
            message: 'Product name and price are required'
        });
    }

    const sql = `
        INSERT INTO products
        (product_name, category, quantity, price, description)
        VALUES (?, ?, ?, ?, ?)
    `;

    const values = [
        product_name,
        category || null,
        quantity ?? 0,
        price,
        description || null
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Error adding product',
                error: err.message
            });
        }

        res.status(201).json({
            message: 'Product added successfully',
            productId: result.insertId
        });
    });
};

// Update Product
const updateProduct = (req, res) => {
    const { id } = req.params;

    const {
        product_name,
        category,
        quantity,
        price,
        description
    } = req.body;

    if (!product_name || price === undefined || price === '') {
        return res.status(400).json({
            message: 'Product name and price are required'
        });
    }

    const sql = `
        UPDATE products
        SET product_name = ?,
            category = ?,
            quantity = ?,
            price = ?,
            description = ?
        WHERE id = ?
    `;

    const values = [
        product_name,
        category || null,
        quantity ?? 0,
        price,
        description || null,
        id
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Error updating product',
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Product not found or no changes made'
            });
        }

        res.status(200).json({
            message: 'Product updated successfully'
        });
    });
};


// Delete Product
const deleteProduct = (req, res) => {
    const { id } = req.params;

    const sql = 'DELETE FROM products WHERE id = ?';

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Error deleting product',
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.status(200).json({
            message: 'Product deleted successfully'
        });
    });
};

module.exports = {
    getProducts,
    addProduct,
    updateProduct,
    deleteProduct
};