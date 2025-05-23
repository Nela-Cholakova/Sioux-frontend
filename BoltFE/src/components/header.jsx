import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import authService from '../api/authService'; // update path if needed
import './css/header.css';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const location = useLocation();

  useEffect(() => {
    if (authService.isLoggedIn()) {
      const token = authService.getDecodedToken();
      let role = token?.role || token?.authorities?.[0];

      if (role?.startsWith('ROLE_')) {
        role = role.replace('ROLE_', '').toUpperCase();
      }

      setUserRole(role);
    }
  }, []);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);
  const isActive = (path) => location.pathname === path;

  const renderLinks = () => {
    switch (userRole) {
      case 'ADMIN':
        return (
          <>
            <li>
              <Link to="/admin" className={isActive('/admin') ? 'active' : ''} onClick={closeMobileMenu}>
                Manager Overview
              </Link>
            </li>
            <li>
              <Link to="/logout" className={isActive('/logout') ? 'active' : ''} onClick={closeMobileMenu}>
                Logout
              </Link>
            </li>
          </>
        );
      case 'EMPLOYEE':
        return (
          <>
            <li>
              <Link to="/track-orders" className={isActive('/track-orders') ? 'active' : ''} onClick={closeMobileMenu}>
                Dashboard
              </Link>
            </li>
            <li>
              <Link to="/logout" className={isActive('/logout') ? 'active' : ''} onClick={closeMobileMenu}>
                Logout
              </Link>
            </li>
          </>
        );
      case 'DRIVER':
        return (
          <>
            <li>
              <Link to="/user/packages" className={isActive('/user/packages') ? 'active' : ''} onClick={closeMobileMenu}>
                My Packages
              </Link>
            </li>
            <li>
              <Link to="/logout" className={isActive('/logout') ? 'active' : ''} onClick={closeMobileMenu}>
                Logout
              </Link>
            </li>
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
          <ul className="nav-links">
            {renderLinks()}
          </ul>
        </nav>

        <button className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`} onClick={toggleMobileMenu} aria-label="Toggle menu">
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-overlay" onClick={closeMobileMenu}></div>
      )}
    </header>
  );
};

export default Header;
