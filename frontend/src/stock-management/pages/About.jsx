import React from 'react';
import {
  FaBullseye,
  FaEye
} from 'react-icons/fa6';
import './style.css';
function About() {
  return (
    <div className="home-page">
      <section className="hero-section about-hero-bg">
        <div className="hero-content">
          <span className="hero-tag">
            ABOUT ZENTORY
          </span>
          <h1>
            Smarter Inventory
            <span> for a Stronger Business</span>
          </h1>
          <p>
            Zentory is a modern inventory management system
            designed to help businesses track, manage and
            grow their stock with ease and confidence.
          </p>
        </div>
      </section>

      <section className="features-section">
        <div className="section-heading">
          <span className="section-tag">
            OUR PURPOSE
          </span>
          <h2>Our Mission & Vision</h2>
          <p>
            Discover the purpose and future goals that drive
            Zentory to make inventory management smarter and easier.
          </p>
        </div>
        <div className="features-container-about">
          <div className="feature-card">
            <div className="feature-icon">
              <FaBullseye />
            </div>
            <h3>Our Mission</h3>
            <p>
              To simplify inventory management through
              innovative technology and deliver real value
              to businesses of all sizes.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <FaEye />
            </div>
            <h3>Our Vision</h3>
            <p>
              To become the most trusted inventory management
              platform, empowering businesses to operate smarter,
              grow faster and achieve more.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
