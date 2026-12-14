const express = require('express');
const router = express.Router();

const { getProducts, addProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const { verifyToken, checkRole } = require('../middleware/authMiddleware');
// Get All Products
router.get('/', verifyToken, getProducts);

// Add Product (Admin Only)
router.post(
    '/',
    verifyToken,
    checkRole('admin'),
    addProduct
);

router.put(
    '/:id',
    verifyToken,
    checkRole('admin'),
    updateProduct
);

// Delete Product (Admin Only)
router.delete(
    '/:id',
    verifyToken,
    checkRole('admin'),
    deleteProduct
);
module.exports = router;