
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const stockRoutes = require('./routes/stockRoutes');
const userRoutes = require('./routes/userRoutes');

// Express application create
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Authentication Routes
app.use('/api/auth', authRoutes);

// Product Routes
app.use('/api/products', productRoutes);

// Stock Routes
app.use('/api/stock', stockRoutes);

// User Routes
app.use('/api/users', userRoutes);

// Home API
app.get('/', (req, res) => {
    res.send('Stock Management System Backend is Running!');
});

// Server Port
const PORT = 3000;

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
