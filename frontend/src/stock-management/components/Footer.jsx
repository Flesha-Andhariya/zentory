
import React from 'react';
import { Link } from 'react-router-dom';
import '../pages/style.css';
import logo from '../img/logo1.png';
import {FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebookF,
  FaEnvelope,
  FaPhone } from "react-icons/fa";
 import { FaLocationDot } from "react-icons/fa6";
 

function Footer() {
  return (
    <footer className="zentory-footer">
        <div className="footer-container">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img src={logo} alt="Zentory Logo" />
            </Link>
            <p>
              Smarter Inventory. Stronger Business.
              Manage your stock with confidence.
            </p>
            <div className="footer-socials">
              <a href="#contact" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="#contact" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#contact" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href="#contact" aria-label="GitHub">
                <FaGithub />
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/contact">Contact</Link>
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
  );
}

export default Footer;