/*import React from 'react';
import { Link } from 'react-router-dom';
import logo from "../img/logo1.png";
import { PiUserCircleFill } from 'react-icons/pi';
import '../pages/style.css';

function Header() {
  return (
     <header className="zentory-header">
        <div className="zentory-navbar">
          <Link to="/" className="logo-link">
            <img src={logo} alt="Zentory Logo" />
          </Link>
          <nav className="zentory-nav">
            <Link to="/" data-text="Home"><span>Home</span></Link>
            <a href="/about" data-text="About"><span>About</span></a>
            <a href="/services" data-text="Services"><span>Services</span></a>
            <a href="#dashboard" data-text="Dashboard"><span>Dashboard</span></a>
            <a href="#contact" data-text="Contact"><span>Contact</span></a>
          </nav>
          <Link to="/login" className="account-btn">
            <PiUserCircleFill />
            <span>Login</span>
          </Link>
        </div>
      </header>
  );
}

export default Header;*/

import React from 'react';
import { Link } from 'react-router-dom';
import logo from "../img/logo1.png";
import { PiUserCircleFill } from 'react-icons/pi';
import '../pages/style.css';
function Header() {
  return (
    <header className="zentory-header">
      <div className="zentory-navbar">
        <Link to="/" className="logo-link">
          <img src={logo} alt="Zentory Logo" />
        </Link>
        <nav className="zentory-nav">
          <Link to="/" data-text="Home">
            <span>Home</span>
          </Link>
          <Link to="/about" data-text="About">
            <span>About</span>
          </Link>
          <Link to="/services" data-text="Services">
            <span>Services</span>
          </Link>
          <Link to="/dashboard" data-text="Dashboard">
            <span>Dashboard</span>
          </Link>
          <Link to="/contact" data-text="Contact">
            <span>Contact</span>
          </Link>
        </nav>
        <Link to="/login" className="account-btn">
          <PiUserCircleFill />
          <span>Login</span>
        </Link>

      </div>
    </header>
  );
}

export default Header;
