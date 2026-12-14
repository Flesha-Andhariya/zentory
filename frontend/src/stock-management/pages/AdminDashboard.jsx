
import { useNavigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './style.css';
import logo from '../img/logo1.png';
import { RiDashboardHorizontalLine, RiStockLine } from "react-icons/ri";
import { MdOutlineProductionQuantityLimits, MdHistory } from "react-icons/md";
import { LuUsers } from "react-icons/lu";
import { TbReportSearch } from "react-icons/tb";
import { AiOutlineSetting } from "react-icons/ai";
import { FaUserTie } from "react-icons/fa";
import { BiError } from "react-icons/bi";

function AdminDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [stockHistory, setStockHistory] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:3000/api/products', {
          method: 'GET',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const result = await response.json();
        if (response.ok) setProducts(result.data);
        else console.log(result.message);
      } catch (error) {
        console.log('Error fetching products:', error);
      }
    };

    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:3000/api/users', {
          method: 'GET',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const result = await response.json();
        if (response.ok) setUsers(result.data);
        else console.log(result.message);
      } catch (error) {
        console.log('Error fetching users:', error);
      }
    };

    const fetchStockHistory = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:3000/api/stock/history', {
          method: 'GET',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const result = await response.json();
        if (response.ok) setStockHistory(result.data);
        else console.log(result.message);
      } catch (error) {
        console.log('Error fetching stock history:', error);
      }
    };

    fetchProducts();
    fetchUsers();
    fetchStockHistory();
  }, []);

  const totalStock = products.reduce((total, product) => total + Number(product.quantity || 0), 0);
  const lowStock = products.filter((product) => Number(product.quantity) <= 5).length;

  const dailyStock = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));
    const nextDate = new Date(date);
    nextDate.setDate(nextDate.getDate() + 1);

    const quantity = stockHistory.reduce((total, item) => {
      const itemDate = new Date(item.created_at);
      if (itemDate >= date && itemDate < nextDate) {
        return total + Number(item.quantity || 0);
      }
      return total;
    }, 0);

    return {
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      quantity
    };
  });

  const maxDailyStock = Math.max(...dailyStock.map((item) => item.quantity), 1);

  const categoryColors = ['#438fff', '#9850ed', '#50c9e8', '#ed65c1'];

  const categoryDistribution = Object.values(
    products.reduce((result, product) => {
      const category = product.category || 'Others';
      if (!result[category]) {
        result[category] = { name: category, quantity: 0 };
      }
      result[category].quantity += Number(product.quantity || 0);
      return result;
    }, {})
  ).filter((item) => item.quantity > 0);

  let currentDegree = 0;

  const stockGradient = categoryDistribution.length > 0 && totalStock > 0
    ? `conic-gradient(${categoryDistribution.map((item, index) => {
        const start = currentDegree;
        const degree = (item.quantity / totalStock) * 360;
        currentDegree += degree;
        return `${categoryColors[index % categoryColors.length]} ${start}deg ${currentDegree}deg`;
      }).join(', ')})`
    : '#304361';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <Link to="/" className="logo">
          <img src={logo} alt="ZENTORY" />
        </Link>
        <p className="sidebar-title">MAIN MENU</p>
        <nav>
          <a href="#dashboard" className="active"><RiDashboardHorizontalLine /> Dashboard</a>
          <a href="#products"><MdOutlineProductionQuantityLimits /> Products</a>
          <a href="#stock"><RiStockLine /> Stock Management</a>
          <a href="#history"><MdHistory /> Stock History</a>
          <a href="#users"><LuUsers /> Users</a>
          <a href="#reports"><TbReportSearch /> Reports</a>
          <a href="#settings"><AiOutlineSetting /> Settings</a>
        </nav>
        <button className="logout-btn" onClick={handleLogout}>↪ Logout</button>
      </aside>

      <main className="admin-main">
        <header className="admin-navbar">
          <div className="dashboard-heading">
            <div>
              <h1>Dashboard Overview</h1>
              <p>Welcome back, {user.name || 'Admin'}! Here's your inventory summary.</p>
            </div>
          </div>
          <div className="admin-user">
            <span><FaUserTie /></span>
            <div>
              <h4>{user.name || 'Admin'}</h4>
              <small>Administrator</small>
            </div>
          </div>
        </header>

        <section className="admin-content" id="dashboard">
          <div className="admin-stats">
            <div className="admin-card card-blue">
              <div className="card-icon"><MdOutlineProductionQuantityLimits /></div>
              <div>
                <h3>Total Products</h3>
                <h2>{products.length}</h2>
              </div>
            </div>
            <div className="admin-card card-purple">
              <div className="card-icon"><RiStockLine /></div>
              <div>
                <h3>Total Stock</h3>
                <h2>{totalStock}</h2>
              </div>
            </div>
            <div className="admin-card card-cyan">
              <div className="card-icon"><LuUsers /></div>
              <div>
                <h3>Total Users</h3>
                <h2>{users.length}</h2>
              </div>
            </div>
            <div className="admin-card card-pink">
              <div className="card-icon"><BiError /></div>
              <div>
                <h3>Low Stock</h3>
                <h2>{lowStock}</h2>
              </div>
            </div>
          </div>

          <div className="dashboard-charts">
            <div className="dashboard-box">
              <h3>Daily Stock Activity</h3>
              <div className="sales-chart">
                <div className="chart-line">
                  <span>{maxDailyStock}</span>
                  <span>{Math.round(maxDailyStock * 0.75)}</span>
                  <span>{Math.round(maxDailyStock * 0.5)}</span>
                  <span>{Math.round(maxDailyStock * 0.25)}</span>
                  <span>0</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div className="chart-bars">
                    {dailyStock.map((item, index) => (
                      <div
                        className="sales-bar"
                        key={index}
                        title={`${item.day}: ${item.quantity} units`}
                        style={{ height: `${(item.quantity / maxDailyStock) * 100}%` }}
                      ></div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-around', color: '#8fa2c0', fontSize: '11px', marginTop: '10px' }}>
                    {dailyStock.map((item, index) => (
                      <span key={index}>{item.day}</span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="chart-info">Daily stock movement for the last 7 days</p>
            </div>

            <div className="dashboard-box">
              <h3>Stock Distribution</h3>
              <div className="stock-distribution">
                <div className="stock-circle" style={{ background: stockGradient }}>
                  <div>
                    <h2>{totalStock}</h2>
                    <small>Total Stock</small>
                  </div>
                </div>
                <div className="stock-legend">
                  {categoryDistribution.length > 0 ? (
                    categoryDistribution.map((item, index) => (
                      <p key={item.name}>
                        <span style={{ background: categoryColors[index % categoryColors.length] }}></span>
                        {item.name} ({item.quantity})
                      </p>
                    ))
                  ) : (
                    <p>No stock available</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="dashboard-box recent-activity">
            <div className="activity-heading">
              <h3>Recent Stock Activity</h3>
              <button>View All</button>
            </div>
            <div className="activity-table">
              <div className="table-heading">
                <span>Product</span>
                <span>Category</span>
                <span>Quantity</span>
                <span>Status</span>
              </div>
              {stockHistory.length > 0 ? (
                stockHistory.slice(0, 5).map((item) => {
                  const product = products.find((p) => p.id === item.product_id);
                  return (
                    <div className="table-heading" key={item.id}>
                      <span>{item.product_name}</span>
                      <span>{product?.category || 'N/A'}</span>
                      <span>{item.quantity}</span>
                      <span>{item.type}</span>
                    </div>
                  );
                })
              ) : (
                <div className="no-data">No recent stock activity available.</div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;