/*import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { MdOutlineProductionQuantityLimits } from 'react-icons/md';
import { RiStockLine } from 'react-icons/ri';
import { LuUsers } from 'react-icons/lu';
import { BiError } from 'react-icons/bi';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import './style.css';

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [stockHistory, setStockHistory] = useState([]);

  // Fetch Dashboard Data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');

        // Get Products
        const productResponse = await fetch('http://localhost:3000/api/products', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const productResult = await productResponse.json();

        if (productResponse.ok) {
          setProducts(productResult.data || []);
        }

        // Get Users
        const userResponse = await fetch('http://localhost:3000/api/users', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const userResult = await userResponse.json();

        if (userResponse.ok) {
          setUsers(userResult.data || []);
        }

        // Get Stock History
        const stockResponse = await fetch('http://localhost:3000/api/stock/history', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const stockResult = await stockResponse.json();

        if (stockResponse.ok) {
          setStockHistory(stockResult.data || []);
        }

      } catch (error) {
        console.log('Dashboard Error:', error);
      }
    };

    fetchDashboardData();
  }, []);

  // Calculate Total Stock and Low Stock
  let totalStock = 0;
  let lowStock = 0;

  for (let i = 0; i < products.length; i++) {
    totalStock += Number(products[i].quantity || 0);

    if (Number(products[i].quantity) <= 5) {
      lowStock++;
    }
  }

  // Calculate Daily Stock Activity
  const dailyStock = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const dayKey = date.toLocaleDateString('en-CA');

    let stockIn = 0;
    let stockOut = 0;

    for (let j = 0; j < stockHistory.length; j++) {
      const historyDate = new Date(stockHistory[j].created_at);
      const historyKey = historyDate.toLocaleDateString('en-CA');

      if (historyKey === dayKey) {
        if (stockHistory[j].type === 'IN') {
          stockIn += Number(stockHistory[j].quantity || 0);
        }

        if (stockHistory[j].type === 'OUT') {
          stockOut += Number(stockHistory[j].quantity || 0);
        }
      }
    }

    dailyStock.push({
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      stockIn: stockIn,
      stockOut: stockOut
    });
  }

  // Calculate Category Wise Stock
  const categoryDistribution = [];

  for (let i = 0; i < products.length; i++) {
    const category = products[i].category || 'Others';
    let found = false;

    for (let j = 0; j < categoryDistribution.length; j++) {
      if (categoryDistribution[j].name === category) {
        categoryDistribution[j].quantity += Number(products[i].quantity || 0);
        found = true;
        break;
      }
    }

    if (!found) {
      categoryDistribution.push({
        name: category,
        quantity: Number(products[i].quantity || 0)
      });
    }
  }

  // Calculate Total Units
  let totalUnits = 0;

  for (let i = 0; i < categoryDistribution.length; i++) {
    totalUnits += categoryDistribution[i].quantity;
  }

  return (
    <div className="admin-dashboard">
      <Sidebar />

      <main className="admin-main">
        <Navbar />

        <section className="admin-content">

          <div className="admin-stats">

            <div className="admin-card">
              <div className="card-icon">
                <MdOutlineProductionQuantityLimits />
              </div>
              <div>
                <h3>Total Products</h3>
                <h2>{products.length}</h2>
              </div>
            </div>

            <div className="admin-card">
              <div className="card-icon">
                <RiStockLine />
              </div>
              <div>
                <h3>Total Stock</h3>
                <h2>{totalStock}</h2>
              </div>
            </div>

            <div className="admin-card">
              <div className="card-icon">
                <LuUsers />
              </div>
              <div>
                <h3>Total Users</h3>
                <h2>{users.length}</h2>
              </div>
            </div>

            <div className="admin-card">
              <div className="card-icon">
                <BiError />
              </div>
              <div>
                <h3>Low Stock</h3>
                <h2>{lowStock}</h2>
              </div>
            </div>

          </div>

          <div className="dashboard-charts">

            <div className="dashboard-box">

              <div className="chart-heading">
                <h3>Daily Stock Activity</h3>

                <div className="chart-legend">
                  <span><i className="legend-in"></i>Stock In</span>
                  <span><i className="legend-out"></i>Stock Out</span>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={dailyStock}>
                  <CartesianGrid vertical={false} />

                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip />

                  <Line
                    className="stock-in-line"
                    type="monotone"
                    dataKey="stockIn"
                    name="Stock In"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    activeDot={{ r: 7 }}
                  />

                  <Line
                    className="stock-out-line"
                    type="monotone"
                    dataKey="stockOut"
                    name="Stock Out"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>

              <p className="chart-info">
                Actual stock movement for the last 7 days
              </p>

            </div>

            <div className="dashboard-box">
              <h3>Stock Distribution</h3>
              <p className="chart-info">Units grouped by category</p>

              <div className="pie-chart-layout">
                <div className="pie-chart-wrapper">

                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryDistribution}
                        dataKey="quantity"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={58}
                        outerRadius={78}
                        paddingAngle={2}
                        stroke="none"
                      >
                        {categoryDistribution.map((item, index) => (
                          <Cell
                            key={index}
                            className={`pie-slice-${index % 4}`}
                          />
                        ))}
                      </Pie>

                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>

                  <div className="pie-center">
                    <h2>{totalUnits}</h2>
                    <span>Total Units</span>
                  </div>

                </div>

                <div className="pie-legend">

                  {categoryDistribution.map((item, index) => {
                    const percentage = totalUnits > 0
                      ? Math.round((item.quantity / totalUnits) * 100)
                      : 0;

                    return (
                      <div className="pie-legend-item" key={index}>
                        <div className="legend-name">
                          <span className={`legend-color pie-slice-${index % 4}`}></span>
                          <span>{item.name}</span>
                        </div>

                        <strong>
                          {item.quantity} ({percentage}%)
                        </strong>
                      </div>
                    );
                  })}

                </div>
              </div>
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;*/



import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { MdOutlineProductionQuantityLimits } from 'react-icons/md';
import { RiStockLine } from 'react-icons/ri';
import { LuUsers } from 'react-icons/lu';
import { BiError } from 'react-icons/bi';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import './style.css';

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [stockHistory, setStockHistory] = useState([]);

  // Fetch Dashboard Data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');

        // Get Products
        const productResponse = await fetch('http://localhost:3000/api/products', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const productResult = await productResponse.json();

        if (productResponse.ok) {
          setProducts(productResult.data || []);
        }

        // Get Users
        const userResponse = await fetch('http://localhost:3000/api/users', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const userResult = await userResponse.json();

        if (userResponse.ok) {
          setUsers(userResult.data || []);
        }

        // Get Stock History
        const stockResponse = await fetch('http://localhost:3000/api/stock/history', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const stockResult = await stockResponse.json();

        if (stockResponse.ok) {
          setStockHistory(stockResult.data || []);
        }

      } catch (error) {
        console.log('Dashboard Error:', error);
      }
    };

    fetchDashboardData();
  }, []);

  // Calculate Total Stock and Low Stock
  let totalStock = 0;
  let lowStock = 0;

  for (let i = 0; i < products.length; i++) {
    totalStock += Number(products[i].quantity || 0);

    if (Number(products[i].quantity) <= 5) {
      lowStock++;
    }
  }

  // Calculate Daily Stock Activity
  const dailyStock = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const dayKey = date.toLocaleDateString('en-CA');

    let stockIn = 0;
    let stockOut = 0;

    for (let j = 0; j < stockHistory.length; j++) {
      const historyDate = new Date(stockHistory[j].created_at);
      const historyKey = historyDate.toLocaleDateString('en-CA');

      if (historyKey === dayKey) {
        if (stockHistory[j].type === 'IN') {
          stockIn += Number(stockHistory[j].quantity || 0);
        }

        if (stockHistory[j].type === 'OUT') {
          stockOut += Number(stockHistory[j].quantity || 0);
        }
      }
    }

    dailyStock.push({
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      stockIn,
      stockOut
    });
  }

  // Calculate Category Wise Stock
  const categoryDistribution = [];

  for (let i = 0; i < products.length; i++) {
    const category = products[i].category || 'Others';
    let found = false;

    for (let j = 0; j < categoryDistribution.length; j++) {
      if (categoryDistribution[j].name === category) {
        categoryDistribution[j].quantity += Number(products[i].quantity || 0);
        found = true;
        break;
      }
    }

    if (!found) {
      categoryDistribution.push({
        name: category,
        quantity: Number(products[i].quantity || 0)
      });
    }
  }

  // Calculate Total Units
  let totalUnits = 0;

  for (let i = 0; i < categoryDistribution.length; i++) {
    totalUnits += categoryDistribution[i].quantity;
  }

  // Get Recent Stock Activity
  const recentStock = [...stockHistory]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 6);

  // Get Low Stock Products
  const lowStockProducts = products.filter((product) => {
    return Number(product.quantity) <= 5;
  });

  return (
    <DashboardLayout
      title="Dashboard Overview"
      subtitle="Welcome back, Admin! Here's your inventory summary."
      lowStockCount={lowStock}
    >

      {/* Dashboard Cards */}
      <div className="admin-stats">

        <div className="admin-card">
          <div className="card-icon">
            <MdOutlineProductionQuantityLimits />
          </div>
          <div>
            <h3>Total Products</h3>
            <h2>{products.length}</h2>
          </div>
        </div>

        <div className="admin-card">
          <div className="card-icon">
            <RiStockLine />
          </div>
          <div>
            <h3>Total Stock</h3>
            <h2>{totalStock}</h2>
          </div>
        </div>

        <div className="admin-card">
          <div className="card-icon">
            <LuUsers />
          </div>
          <div>
            <h3>Total Users</h3>
            <h2>{users.length}</h2>
          </div>
        </div>

        <div className="admin-card">
          <div className="card-icon">
            <BiError />
          </div>
          <div>
            <h3>Low Stock</h3>
            <h2>{lowStock}</h2>
          </div>
        </div>

      </div>

      {/* Dashboard Charts */}
      <div className="dashboard-charts">

        {/* Daily Stock Activity */}
        <div className="dashboard-box">

          <div className="chart-heading">
            <h3>Daily Stock Activity</h3>

            <div className="chart-legend">
              <span><i className="legend-in"></i>Stock In</span>
              <span><i className="legend-out"></i>Stock Out</span>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={dailyStock}>
              <CartesianGrid vertical={false} />

              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
              />

              <Tooltip />

              <Line
                className="stock-in-line"
                type="monotone"
                dataKey="stockIn"
                name="Stock In"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 7 }}
              />

              <Line
                className="stock-out-line"
                type="monotone"
                dataKey="stockOut"
                name="Stock Out"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>

          <p className="chart-info">
            Actual stock movement for the last 7 days
          </p>

        </div>

        {/* Stock Distribution */}
        <div className="dashboard-box">

          <h3>Stock Distribution</h3>
          <p className="chart-info">Units grouped by category</p>

          <div className="pie-chart-layout">

            <div className="pie-chart-wrapper">

              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryDistribution}
                    dataKey="quantity"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={58}
                    outerRadius={78}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {categoryDistribution.map((item, index) => (
                      <Cell
                        key={index}
                        className={`pie-slice-${index % 4}`}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

              <div className="pie-center">
                <h2>{totalUnits}</h2>
                <span>Total Units</span>
              </div>

            </div>

            <div className="pie-legend">

              {categoryDistribution.map((item, index) => {
                const percentage = totalUnits > 0
                  ? Math.round((item.quantity / totalUnits) * 100)
                  : 0;

                return (
                  <div className="pie-legend-item" key={index}>
                    <div className="legend-name">
                      <span className={`legend-color pie-slice-${index % 4}`}></span>
                      <span>{item.name}</span>
                    </div>

                    <strong>
                      {item.quantity} ({percentage}%)
                    </strong>
                  </div>
                );
              })}

            </div>
          </div>
        </div>

      </div>

      {/* Recent Stock and Low Stock */}
      <div className="dashboard-bottom">

        {/* Recent Stock Activity */}
        <div className="dashboard-box recent-stock-box">

          <div className="bottom-heading">
            <div>
              <h3>Recent Stock Activity</h3>
              <p>Latest inventory transactions</p>
            </div>
          </div>

          <div className="recent-stock-table">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Type</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {recentStock.map((item, index) => (
                  <tr key={item.id || index}>

                    <td>
                      {item.product_name || item.name || `Product ${item.product_id}`}
                    </td>

                    <td>
                      {item.type === 'IN' ? '+' : '-'}
                      {item.quantity}
                    </td>

                    <td>
                      <span className={`stock-type ${String(item.type).toLowerCase()}`}>
                        {item.type}
                      </span>
                    </td>

                    <td>
                      {new Date(item.created_at).toLocaleString()}
                    </td>

                  </tr>
                ))}

                {recentStock.length === 0 && (
                  <tr>
                    <td colSpan="4">No stock activity found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>

        {/* Low Stock Alerts */}
        <div className="dashboard-box low-stock-box">

          <div className="bottom-heading">
            <div>
              <h3>Low Stock Alerts</h3>
              <p>Products with 5 or fewer units remaining</p>
            </div>
          </div>

          <div className="low-stock-list">

            {lowStockProducts.map((product, index) => (
              <div className="low-stock-item" key={product.id || index}>

                <div>
                  <h4>{product.product_name || product.name}</h4>
                  <p>Remaining Stock</p>
                </div>

                <span className={`stock-quantity ${
                  Number(product.quantity) === 0 ? 'out-stock' : ''
                }`}>
                  {product.quantity} Left
                </span>

              </div>
            ))}

            {lowStockProducts.length === 0 && (
              <p className="no-low-stock">
                All products have sufficient stock.
              </p>
            )}

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default AdminDashboard;
