
import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import './style.css';

function StockHistory() {
    const [history, setHistory] = useState([]);
    const [search, setSearch] = useState('');
    const [type, setType] = useState('All');
    const [date, setDate] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const token = localStorage.getItem('token');

    // Fetch Stock History
    const fetchHistory = async () => {
        try {
            const response = await fetch(
                'http://localhost:3000/api/stock/history',
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Failed to fetch stock history');
            }

            setHistory(result.data || []);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    // Search and Filter
    const filteredHistory = history.filter((item) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            item.product_name?.toLowerCase().includes(searchText) ||
            item.email?.toLowerCase().includes(searchText) ||
            item.role?.toLowerCase().includes(searchText);

        const matchesType =
            type === 'All' || item.type === type;

        const itemDate = new Date(item.created_at);
        const selectedDate = date
            ? itemDate.toLocaleDateString('en-CA')
            : '';

        const matchesDate =
            !date || selectedDate === date;

        return matchesSearch && matchesType && matchesDate;
    });

    // Calculate Stock IN and OUT
    const totalStockIn = filteredHistory
        .filter((item) => item.type === 'IN')
        .reduce((total, item) => total + Number(item.quantity), 0);

    const totalStockOut = filteredHistory
        .filter((item) => item.type === 'OUT')
        .reduce((total, item) => total + Number(item.quantity), 0);

    // Format Date and Time
    const formatDate = (value) => {
        return new Date(value).toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <DashboardLayout>
            <div className="history-page">

                <div className="history-header">
                    <h2>Stock History</h2>
                    <p>Complete audit trail of every stock IN and OUT transaction</p>
                </div>

                {/* History Table */}
                <div className="history-card">

                    <div className="history-filters">

                        <input
                            type="text"
                            placeholder="Search by product, user or email..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <select
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                        >
                            <option value="All">All Types (IN & OUT)</option>
                            <option value="IN">Stock IN</option>
                            <option value="OUT">Stock OUT</option>
                        </select>

                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                        />

                    </div>

                    {loading ? (
                        <p className="history-message">Loading stock history...</p>
                    ) : error ? (
                        <p className="history-error">{error}</p>
                    ) : (
                        <div className="history-table-wrapper">

                            <table className="history-table">

                                <thead>
                                    <tr>
                                        <th>PRODUCT</th>
                                        <th>TYPE</th>
                                        <th>QUANTITY</th>
                                        <th>USER</th>
                                        <th>ROLE</th>
                                        <th>DATE & TIME</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredHistory.length > 0 ? (
                                        filteredHistory.map((item) => (
                                            <tr key={item.id}>

                                                <td className="product-name">
                                                    {item.product_name}
                                                </td>

                                                <td>
                                                    <span className={`history-badge ${item.type === 'IN' ? 'badge-in' : 'badge-out'}`}>
                                                        {item.type}
                                                    </span>
                                                </td>

                                                <td className={item.type === 'IN' ? 'in-text' : 'out-text'}>
                                                    {item.type === 'IN' ? '+' : '-'}
                                                    {item.quantity}
                                                </td>

                                                <td className="user-email">
                                                    {item.email}
                                                </td>

                                                <td>
                                                    <span className={`role-badge role-${item.role}`}>
                                                        {item.role}
                                                    </span>
                                                </td>

                                                <td className="history-date">
                                                    {formatDate(item.created_at)}
                                                </td>

                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6" className="no-history">
                                                No stock history found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>

                            </table>

                        </div>
                    )}

                </div>

            </div>
        </DashboardLayout>
    );
}

export default StockHistory;
