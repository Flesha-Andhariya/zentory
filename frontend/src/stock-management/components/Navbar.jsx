
import React from 'react';
import { FaUserTie } from 'react-icons/fa';
function Navbar() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  return (
    <header className="admin-navbar">

      <div className="dashboard-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>
            Welcome back, {user.name || 'Admin'}! Here's your inventory summary.
          </p>
        </div>
      </div>
      <div className="admin-user">
        <span>
          <FaUserTie />
        </span>
        <div>
          <h4>{user.name || 'Admin'}</h4>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
