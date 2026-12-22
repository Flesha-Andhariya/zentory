import React from 'react';
import {
  FaLocationDot,
  FaEnvelope,
  FaPhone,
  FaArrowRight
} from 'react-icons/fa6';

import './style.css';

function Contact() {
  return (
    <div className="home-page">

      {/* Contact Hero Section */}
      <section className="hero-section contact-hero-bg">
        <div className="hero-content">
          <span className="hero-tag">
            CONTACT US
          </span>

          <h1>
            Get In Touch
            <span> With Zentory</span>
          </h1>

          <p>
            Have questions or need assistance?
            Our team is always ready to help you
            with your inventory management needs.
          </p>
        </div>
      </section>

      {/* Existing Contact Section */}
      <section className="features-section">
        <div className="section-heading">
          <span className="section-tag">
            CONTACT US
          </span>
          <h2>Get In Touch With Zentory</h2>
          <p>
            Have questions or need assistance?
            Feel free to contact us. We are here to help.
          </p>
        </div>

        <div className="features-container-contact">
          <div className="feature-card">
            <div className="feature-icon">
              <FaLocationDot />
            </div>
            <h3>Our Location</h3>
            <p>
              Bhavnagar, Gujarat, India
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Bhavnagar+Gujarat+India"
              target="_blank"
              rel="noopener noreferrer"
              className="primary-btn"
            >
              View Location <FaArrowRight />
            </a>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <FaEnvelope />
            </div>
            <h3>Email Us</h3>
            <p>
              zentory@gmail.com
            </p>
            <a
              href="mailto:zentory@gmail.com"
              className="primary-btn"
            >
              Send Email <FaArrowRight />
            </a>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <FaPhone />
            </div>
            <h3>Call Us</h3>
            <p>
              +91 1234567890
            </p>
            <a
              href="tel:+911234567890"
              className="primary-btn"
            >
              Call Now <FaArrowRight />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;



