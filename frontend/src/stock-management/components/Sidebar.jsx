
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../img/logo1.png';
import {
  RiDashboardHorizontalLine,
  RiStockLine
} from 'react-icons/ri';

import {
  MdOutlineProductionQuantityLimits,
  MdHistory
} from 'react-icons/md';

import { LuUsers } from 'react-icons/lu';
import { TbReportSearch } from 'react-icons/tb';
import { AiOutlineSetting } from 'react-icons/ai';

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <aside className="admin-sidebar">

      <Link to="/" className="logo">
        <img src={logo} alt="ZENTORY" />
      </Link>

      <p className="sidebar-title">MAIN MENU</p>

      <nav>
        <Link to="/admin-dashboard" className="active">
          <RiDashboardHorizontalLine />
          Dashboard
        </Link>

        <Link to="/products">
          <MdOutlineProductionQuantityLimits />
          Products
        </Link>

        <Link to="/stock">
          <RiStockLine />
          Stock Management
        </Link>

        <Link to="/stock-history">
          <MdHistory />
          Stock History
        </Link>

        <Link to="/users">
          <LuUsers />
          Users
        </Link>

        <Link to="/reports">
          <TbReportSearch />
          Reports
        </Link>

        <Link to="/settings">
          <AiOutlineSetting />
          Settings
        </Link>
      </nav>

      <button className="logout-btn" onClick={handleLogout}>
        ↪ Logout
      </button>

    </aside>
  );
}

export default Sidebar;
