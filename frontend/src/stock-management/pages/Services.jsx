
import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaBoxesStacked,
  FaTruck,
  FaChartLine
} from 'react-icons/fa6';

import './style.css';

function Services() {
  return (
    <div className="home-page">
      <section className="hero-section services-hero-bg">
        <div className="hero-content">
          <span className="hero-tag">
            OUR SERVICES
          </span>
          <h1>
            Complete Inventory
            <span> Management Solutions</span>
          </h1>
          <p>
            Zentory provides simple and powerful tools
            to manage products, track stock movements
            and monitor your inventory efficiently.
          </p>
        </div>
      </section>

      <section className="features-section">
        <div className="section-heading">
          <span className="section-tag">
            WHAT WE OFFER
          </span>
          <h2>
            Our Inventory Services
          </h2>
          <p>
            Manage every part of your inventory
            from one simple platform.
          </p>
        </div>
        <div className="features-container-services">
          <div className="feature-card">
            <div className="feature-icon">
              <FaBoxesStacked />
            </div>
            <h3>Product Management</h3>
            <p>
              Add, update, delete and manage
              all your products in one place.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <FaTruck />
            </div>
            <h3>Stock Management</h3>
            <p>
              Track stock quantities and manage
              stock-in and stock-out operations easily.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <FaChartLine />
            </div>
            <h3>Stock Reports</h3>
            <p>
              View stock reports, product quantities
              and total inventory value.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;
