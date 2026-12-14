
import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './style.css';
import logo from '../img/logo1.png';

import { RiDashboardHorizontalLine, RiStockLine } from "react-icons/ri";
import { MdOutlineProductionQuantityLimits, MdHistory } from "react-icons/md";
import { TbReportSearch } from "react-icons/tb";
import { FaUserTie } from "react-icons/fa";
import { BiError } from "react-icons/bi";

function SupervisorDashboard() {

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const [products, setProducts] = useState([]);
  const [stockHistory, setStockHistory] = useState([]);
  const [stockReport, setStockReport] = useState([]);

  const [productId, setProductId] = useState('');
  const [type, setType] = useState('IN');
  const [quantity, setQuantity] = useState('');
  const [note, setNote] = useState('');

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');

  // Fetch Dashboard Data
  const fetchDashboardData = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`
      };

      const [productRes, historyRes, reportRes] = await Promise.all([
        fetch('http://localhost:3000/api/products', { headers }),
        fetch('http://localhost:3000/api/stock/history', { headers }),
        fetch('http://localhost:3000/api/stock/report', { headers })
      ]);

      const productData = await productRes.json();
      const historyData = await historyRes.json();
      const reportData = await reportRes.json();

      if (!productRes.ok || !historyRes.ok || !reportRes.ok) {
        throw new Error('Unable to fetch dashboard data');
      }

      setProducts(productData.data || []);
      setStockHistory(historyData.data || []);
      setStockReport(reportData.data || []);

    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate('/');
      return;
    }

    fetchDashboardData();
  }, []);

  // Stock Calculation
  const totalStock = products.reduce(
    (total, product) => total + Number(product.quantity || 0), 0
  );

  const lowStock = products.filter(
    product => Number(product.quantity) <= 5
  ).length;

  // Add Stock IN / OUT
  const handleStockSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setMessage('');

    try {
      const response = await fetch('http://localhost:3000/api/stock', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          product_id: productId,
          type,
          quantity: Number(quantity),
          note
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Stock entry failed');
      }

      setMessage(result.message);
      setProductId('');
      setQuantity('');
      setNote('');
      setType('IN');

      fetchDashboardData();

    } catch (err) {
      setError(err.message);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="admin-dashboard">

      {/* Sidebar */}
      <aside className="admin-sidebar">

        <Link to="/" className="logo">
          <img src={logo} alt="ZENTORY" />
        </Link>

        <p className="sidebar-title">MAIN MENU</p>

        <nav>
          <a href="#dashboard" className="active">
            <RiDashboardHorizontalLine /> Dashboard
          </a>

          <a href="#products">
            <MdOutlineProductionQuantityLimits /> Products
          </a>

          <a href="#stock">
            <RiStockLine /> Stock Management
          </a>

          <a href="#history">
            <MdHistory /> Stock History
          </a>

          <a href="#reports">
            <TbReportSearch /> Reports
          </a>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          ↪ Logout
        </button>

      </aside>

      {/* Main Content */}
      <main className="admin-main">

        {/* Navbar */}
        <header className="admin-navbar">

          <div className="dashboard-heading">
            <h1>Supervisor Dashboard</h1>
            <p>
              Welcome back, {user.name || 'Supervisor'}! 
              Manage your daily stock activities.
            </p>
          </div>

          <div className="admin-user">
            <span><FaUserTie /></span>
            <div>
              <h4>{user.name || 'Supervisor'}</h4>
            </div>
          </div>

        </header>

        <section className="admin-content" id="dashboard">

          {/* Statistics */}
          <div className="admin-stats">

            <div className="admin-card card-blue">
              <div className="card-icon">
                <MdOutlineProductionQuantityLimits />
              </div>
              <div>
                <h3>Total Products</h3>
                <h2>{products.length}</h2>
              </div>
            </div>

            <div className="admin-card card-purple">
              <div className="card-icon">
                <RiStockLine />
              </div>
              <div>
                <h3>Total Stock</h3>
                <h2>{totalStock}</h2>
              </div>
            </div>

            <div className="admin-card card-pink">
              <div className="card-icon">
                <BiError />
              </div>
              <div>
                <h3>Low Stock</h3>
                <h2>{lowStock}</h2>
              </div>
            </div>

            <div className="admin-card card-cyan">
              <div className="card-icon">
                <MdHistory />
              </div>
              <div>
                <h3>Stock Entries</h3>
                <h2>{stockHistory.length}</h2>
              </div>
            </div>

          </div>

          {/* Stock Management */}
          <div className="dashboard-box supervisor-stock-form" id="stock">

            <h3>Stock Management</h3>

            <form onSubmit={handleStockSubmit}>

              <label>Select Product</label>

              <select
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
                required
              >
                <option value="">Select Product</option>

                {products.map(product => (
                  <option key={product.id} value={product.id}>
                    {product.product_name}
                  </option>
                ))}
              </select>

              <label>Stock Type</label>

              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="IN">Stock IN</option>
                <option value="OUT">Stock OUT</option>
              </select>

              <label>Quantity</label>

              <input
                type="number"
                min="1"
                placeholder="Enter quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />

              <label>Note</label>

              <input
                type="text"
                placeholder="Enter note (optional)"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />

              {error && <p className="error-message">{error}</p>}
              {message && <p className="success-message">{message}</p>}

              <button type="submit">Submit Stock Entry</button>

            </form>

          </div>

          {/* Products */}
          <div className="dashboard-box recent-activity" id="products">

            <h3>Available Products</h3>

            <div className="activity-table">

              <div className="table-heading">
                <span>Product</span>
                <span>Category</span>
                <span>Quantity</span>
                <span>Price</span>
              </div>

              {products.length > 0 ? (
                products.map(product => (
                  <div className="table-heading" key={product.id}>
                    <span>{product.product_name}</span>
                    <span>{product.category}</span>
                    <span>{product.quantity}</span>
                    <span>₹{product.price}</span>
                  </div>
                ))
              ) : (
                <div className="no-data">No products available.</div>
              )}

            </div>
          </div>

          {/* Stock History */}
          <div className="dashboard-box recent-activity" id="history">

            <h3>Recent Stock History</h3>

            <div className="activity-table">

              <div className="table-heading">
                <span>Product</span>
                <span>Type</span>
                <span>Quantity</span>
                <span>User</span>
              </div>

              {stockHistory.length > 0 ? (
                stockHistory.slice(0, 10).map(item => (
                  <div className="table-heading" key={item.id}>
                    <span>{item.product_name}</span>
                    <span>{item.type}</span>
                    <span>{item.quantity}</span>
                    <span>{item.email}</span>
                  </div>
                ))
              ) : (
                <div className="no-data">No stock history available.</div>
              )}

            </div>
          </div>

          {/* Reports */}
          <div className="dashboard-box recent-activity" id="reports">

            <h3>Stock Report</h3>

            <div className="activity-table">

              <div className="table-heading">
                <span>Product</span>
                <span>Category</span>
                <span>Quantity</span>
                <span>Total Value</span>
              </div>

              {stockReport.length > 0 ? (
                stockReport.map(item => (
                  <div className="table-heading" key={item.id}>
                    <span>{item.product_name}</span>
                    <span>{item.category}</span>
                    <span>{item.quantity}</span>
                    <span>₹{item.total_value}</span>
                  </div>
                ))
              ) : (
                <div className="no-data">No report available.</div>
              )}

            </div>
          </div>

        </section>
      </main>
    </div>
  );
}

export default SupervisorDashboard;