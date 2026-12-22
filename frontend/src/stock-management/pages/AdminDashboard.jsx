/*import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { useState, useEffect } from 'react';
import {
  MdOutlineProductionQuantityLimits
} from 'react-icons/md';
import { RiStockLine } from 'react-icons/ri';
import { LuUsers } from 'react-icons/lu';
import { BiError } from 'react-icons/bi';
import './style.css';

function AdminDashboard() {
    const [products, setProducts] = useState([]);
    const [users, setUsers] = useState([]);
    useEffect(() => {
      const fetchDashboardData = async () => {
        try {
          const token = localStorage.getItem('token');
          const productResponse = await fetch(
            'http://localhost:3000/api/products',
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );
          const productResult = await productResponse.json();
          if (productResponse.ok) {
            setProducts(productResult.data || []);
          } else {
            console.log(productResult.message);
          }
          const userResponse = await fetch(
            'http://localhost:3000/api/users',
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );
          const userResult = await userResponse.json();
          if (userResponse.ok) {
            setUsers(userResult.data || []);
          } else {
            console.log(userResult.message);
          }
        } catch (error) {
          console.log('Dashboard data error:', error);
        }
      };
      fetchDashboardData();
    }, []);
    const totalStock = products.reduce(
      (total, product) => total + Number(product.quantity || 0),
      0
    );
    const lowStock = products.filter(
      (product) => Number(product.quantity) <= 5
    ).length;

  const dailyStock = [
  { day: 'Mon', quantity: 45 },
  { day: 'Tue', quantity: 65 },
  { day: 'Wed', quantity: 35 },
  { day: 'Thu', quantity: 80 },
  { day: 'Fri', quantity: 55 },
  { day: 'Sat', quantity: 90 },
  { day: 'Sun', quantity: 70 }
];

const categoryDistribution = [
  { name: 'Electronics', quantity: 45, color: '#438fff' },
  { name: 'Accessories', quantity: 30, color: '#9850ed' },
  { name: 'Furniture', quantity: 15, color: '#50c9e8' },
  { name: 'Others', quantity: 10, color: '#ed65c1' }
];

const stockGradient =
  'conic-gradient(#438fff 0% 45%, #9850ed 45% 75%, #50c9e8 75% 90%, #ed65c1 90% 100%)';
  return (
    <div className="admin-dashboard">
      <Sidebar />
      <main className="admin-main">
        <Navbar />
        <section className="admin-content">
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
            <div className="admin-card card-cyan">
              <div className="card-icon">
                <LuUsers />
              </div>
              <div>
                <h3>Total Users</h3>
                <h2>{users.length}</h2>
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
          </div>
          <div className="dashboard-charts">
            <div className="dashboard-box">
              <h3>Daily Stock Activity</h3>
              <div className="sales-chart">
                <div className="chart-bars">
                  {dailyStock.map((item, index) => (
                    <div className="chart-bar-item" key={index}>
                      <div className="bar-value">{item.quantity}</div>
                      <div
                        className="sales-bar"
                        style={{ height: `${item.quantity}%` }}
                        title={`${item.day}: ${item.quantity} units`}
                      ></div>
                      <span>{item.day}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="chart-info">
                Daily stock movement for the last 7 days
              </p>
            </div>
            <div className="dashboard-box">
              <h3>Stock Distribution</h3>
              <div className="stock-distribution">
                <div
                  className="stock-circle"
                  style={{ background: stockGradient }}
                >
                  <div>
                    <h2>100</h2>
                    <small>Total Stock</small>
                  </div>
                </div>
                <div className="stock-legend">
                  {categoryDistribution.map((item, index) => (
                    <p key={index}>
                      <span style={{ background: item.color }}></span>
                      {item.name} ({item.quantity}%)
                    </p>
                  ))}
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
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import {
  MdOutlineProductionQuantityLimits
} from 'react-icons/md';
import { RiStockLine } from 'react-icons/ri';
import { LuUsers } from 'react-icons/lu';
import { BiError } from 'react-icons/bi';
import {
  BarChart,
  Bar,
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

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');

        const productResponse = await fetch(
          'http://localhost:3000/api/products',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const productResult = await productResponse.json();

        if (productResponse.ok) {
          setProducts(productResult.data || []);
        } else {
          console.log(productResult.message);
        }

        const userResponse = await fetch(
          'http://localhost:3000/api/users',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const userResult = await userResponse.json();

        if (userResponse.ok) {
          setUsers(userResult.data || []);
        } else {
          console.log(userResult.message);
        }
      } catch (error) {
        console.log('Dashboard data error:', error);
      }
    };

    fetchDashboardData();
  }, []);

  const totalStock = products.reduce(
    (total, product) => total + Number(product.quantity || 0),
    0
  );

  const lowStock = products.filter(
    (product) => Number(product.quantity) <= 5
  ).length;

  const dailyStock = [
    { day: 'Mon', quantity: 45 },
    { day: 'Tue', quantity: 65 },
    { day: 'Wed', quantity: 35 },
    { day: 'Thu', quantity: 80 },
    { day: 'Fri', quantity: 55 },
    { day: 'Sat', quantity: 90 },
    { day: 'Sun', quantity: 70 }
  ];

  const categoryColors = [
    '#438fff',
    '#9850ed',
    '#50c9e8',
    '#ed65c1'
  ];

  const categoryDistribution = Object.values(
    products.reduce((result, product) => {
      const category = product.category || 'Others';

      if (!result[category]) {
        result[category] = {
          name: category,
          quantity: 0
        };
      }

      result[category].quantity += Number(product.quantity || 0);

      return result;
    }, {})
  ).filter((item) => item.quantity > 0);

  return (
    <div className="admin-dashboard">
      <Sidebar />
      <main className="admin-main">
        <Navbar />
        <section className="admin-content">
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

            <div className="admin-card card-cyan">
              <div className="card-icon">
                <LuUsers />
              </div>
              <div>
                <h3>Total Users</h3>
                <h2>{users.length}</h2>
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
          </div>

          <div className="dashboard-charts">
            <div className="dashboard-box">
              <h3>Daily Stock Activity</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={dailyStock}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#304361" />
                  <XAxis dataKey="day" stroke="#8fa2c0" />
                  <YAxis stroke="#8fa2c0" />
                  <Tooltip />
                  <Bar
                    dataKey="quantity"
                    fill="#438fff"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
              <p className="chart-info">
                Daily stock movement for the last 7 days
              </p>
            </div>

            <div className="dashboard-box">
              <h3>Stock Distribution</h3>
              <div className="stock-distribution">
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={categoryDistribution}
                      dataKey="quantity"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={100}
                      paddingAngle={4}
                    >
                      {categoryDistribution.map((item, index) => (
                        <Cell
                          key={index}
                          fill={categoryColors[index % categoryColors.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
