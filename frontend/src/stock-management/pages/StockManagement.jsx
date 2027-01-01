
import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import './style.css';

function StockManagement() {
    const [products, setProducts] = useState([]);
    const [productId, setProductId] = useState('');
    const [type, setType] = useState('IN');
    const [quantity, setQuantity] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const token = localStorage.getItem('token');

    // Get all products
    const fetchProducts = async () => {
        try {
            const response = await fetch('http://localhost:3000/api/products', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Unable to load products');
            }
            const productList = result.data || [];
            setProducts(productList);

            if (productList.length > 0) {
                setProductId(String(productList[0].id));
            }
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Handle Stock IN and OUT
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        if (!productId || Number(quantity) <= 0) {
            setError('Please select a product and enter a valid quantity.');
            return;
        }

        setLoading(true);

        try {
            const response = await fetch('http://localhost:3000/api/stock', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    product_id: Number(productId),
                    type: type,
                    quantity: Number(quantity)
                })
            });

            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.message || 'Stock operation failed');
            }
            setMessage(`${result.message}. New quantity: ${result.newQuantity}`);
            setQuantity('');
            await fetchProducts();
        } catch (err) {
            setError(err.message);
        }
        setLoading(false);
    };

    return (
        <DashboardLayout>
            <div className="stock-page">
                <div className="stock-card">
                    <h3>Record Stock Movement</h3>
                    <p className="stock-subtitle">
                        Select a product and update its inventory quantity.
                    </p>
                    <form onSubmit={handleSubmit}>
                        <div className="stock-group">
                            <label>Select Product </label>
                            <select
                                value={productId}
                                onChange={(e) => setProductId(e.target.value)}
                                required
                            >
                                <option value="">Select Product</option>
                                {products.map((product) => (
                                    <option key={product.id} value={product.id}>
                                        {product.product_name} - Available: {product.quantity}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="stock-group">
                            <label>Operation Type </label>
                            <div className="stock-type">
                                <button
                                    type="button"
                                    className={type === 'IN' ? 'active in' : ''}
                                    onClick={() => setType('IN')}
                                >
                                    + Stock IN
                                    
                                </button>
                                <button
                                    type="button"
                                    className={type === 'OUT' ? 'active out' : ''}
                                    onClick={() => setType('OUT')}
                                >
                                    − Stock OUT
                                </button>
                            </div>
                        </div>
                        <div className="stock-group">
                            <label>Enter Quantity *</label>
                            <input
                                type="number"
                                min="1"
                                placeholder="Enter quantity"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                required
                            />
                        </div>
                        {message && (
                            <div className="stock-success">
                                {message}
                            </div>
                        )}
                        {error && (
                            <div className="stock-error">
                                {error}
                            </div>
                        )}
                        <button
                            type="submit"
                            className="stock-submit"
                            disabled={loading || products.length === 0}
                        >
                            {loading ? 'Processing...' : `Confirm Stock ${type}`}
                        </button>
                    </form>
                </div>
            </div>
        </DashboardLayout>
    );
}

export default StockManagement;
