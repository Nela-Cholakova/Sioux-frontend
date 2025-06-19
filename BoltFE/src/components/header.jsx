import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../components/AuthContext'; 
import './css/header.css';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { userRole, logout, isReady} = useAuth(); 


  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);
  const isActive = (path) => location.pathname === path;

  const renderLinks = () => {
    if (!isReady) {
      return null;
    }
    
    switch (userRole) {
      case 'MANAGER':
        return (
          <>
            <li><Link to="/union" onClick={closeMobileMenu}>Manager Overview</Link></li>
            <li><Link to="/statistics" onClick={closeMobileMenu}>Statistics</Link></li>
            <li><Link to="/logout" onClick={closeMobileMenu}>Logout</Link></li>
          </>
        );
      case 'EMPLOYEE':
        return (
          <>
            <li><Link to="/track-orders" onClick={closeMobileMenu}>Dashboard</Link></li>
            <li><Link to="/logout" onClick={closeMobileMenu}>Logout</Link></li>
          </>
        );
      case 'DRIVER':
        return (
          <>
            <li><Link to="/union" onClick={closeMobileMenu}>My Packages</Link></li>
            <li><Link to="/logout" onClick={closeMobileMenu}>Logout</Link></li>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <Link to="/" className="logo-container">
            <img src="/logo.jpg" alt="Logo" className="logo" style={{ maxWidth: '120px', height: 'auto' }} />
          </Link>
        </div>
        <nav className={`navigation ${mobileMenuOpen ? 'active' : ''}`}>
          <ul className="nav-links">{renderLinks()}</ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
