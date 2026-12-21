import React from 'react';
import { Link } from 'react-router-dom';
import './style.css';
import {
  FaBoxesStacked,
  FaChartLine,
  FaShieldHalved,
  FaBolt,
  FaArrowRight
} from "react-icons/fa6";

function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">
            SMART INVENTORY MANAGEMENT
          </span>
          <h1>
            Manage Your Stock
            <span> Smarter & Faster</span>
          </h1>
          <p>
            Take control of your inventory with Zentory.
            Manage products, track stock movements and
            monitor your business in one place.
          </p>
          <div className="hero-buttons">
            <Link to="/login" className="primary-btn">
              Get Started <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="section-heading">
          <span className="section-tag">WHY CHOOSE ZENTORY</span>
          <h2>
            Powerful Features for Your Business
          </h2>
          <p>
            Everything you need to manage your inventory
            easily, efficiently and securely.
          </p>
        </div>
        <div className="features-container-home">
          <div className="feature-card">
            <div className="feature-icon">
              <FaBoxesStacked />
            </div>
            <h3>Real-Time Tracking</h3>
            <p>
              Track your stock levels and product movements
              with accurate inventory updates.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <FaChartLine />
            </div>
            <h3>Smart Reports</h3>
            <p>
              Get detailed stock reports and useful insights
              to make better business decisions.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <FaShieldHalved />
            </div>
            <h3>Secure & Reliable</h3>
            <p>
              Keep your inventory information protected
              with secure login and role-based access.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <FaBolt />
            </div>
            <h3>Fast Performance</h3>
            <p>
              Manage products and stock operations
              smoothly from one simple platform.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;





