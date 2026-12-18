import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../img/logo1.png';
import './style.css';
import { PiUserCircleFill } from "react-icons/pi";
import { MdInventory } from "react-icons/md";
import {
  FaBoxesStacked,
  FaChartLine,
  FaShieldHalved,
  FaBolt,
  FaArrowRight,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebookF,
  FaEnvelope,
  FaPhone,
  FaLocationDot
} from "react-icons/fa6";

function Home() {
  return (
    <div className="home-page">

      <header className="zentory-header">
        <div className="zentory-navbar">

          <Link to="/" className="logo-link">
            <img src={logo} alt="Zentory Logo" />
          </Link>
          <nav className="zentory-nav">
            <Link to="/" data-text="Home"><span>Home</span></Link>
            <a href="#about" data-text="About"><span>About</span></a>
            <a href="#services" data-text="Services"><span>Services</span></a>
            <a href="#dashboard" data-text="Dashboard"><span>Dashboard</span></a>
            <a href="#contact" data-text="Contact"><span>Contact</span></a>
          </nav>
          <Link to="/login" className="account-btn">
            <PiUserCircleFill />
            <span>Login</span>
          </Link>

        </div>
      </header>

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

      <section className="features-section" id="services">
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
        <div className="features-container">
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

      <footer className="zentory-footer" id="contact">
        <div className="footer-container">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img src={logo} alt="Zentory Logo" />
            </Link>
            <p>
              Smarter Inventory. Stronger Business.
              Manage your stock with confidence.
            </p>
            
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <a href="#about">About Us</a>
            <a href="#services">Services</a>
            <a href="#dashboard">Dashboard</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-contact">
            <h3>Contact Us</h3>
            <p>
              <a href="https://maps.app.goo.gl/X7L3pPzEJQSbNtZBA"
									    target="_blank" className="contact-item">
									 <FaLocationDot />Bhavnagar, Gujarat 364002
							</a>
            </p>
            <p>
              <a href="mailto:contact@localhost" className="contact-item">
                <FaEnvelope />zentory@gmail.com
              </a>
            </p>
            <p>
              <a href="tel:+1234567890" className="contact-item" >
                 <FaPhone />+911234567890
              </a>    
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © 2026 Zentory. All Rights Reserved.
          </p>
          <p>
            Made with <span>♥</span> for a Smarter Tomorrow.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
