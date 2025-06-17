import React from 'react';
import './css/footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <img 
            src="/logo-footer.png" 
            alt="Sioux Technologies" 
            className="footer-logo-img"
          />
        </div>

        <div className="footer-copyright">
          &copy; {currentYear} Sioux Technologies. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
