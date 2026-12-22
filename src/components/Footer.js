import React from 'react';
import './../Footer.css';

const Footer = () => {
  return (
    <div className="footer-container">
      <hr className="footer-divider" />
      <div className="footer-content">
        <h3>Developed by Shailja Mishra</h3>
        <p>Store Locations Finder</p>
        <div className="social-icons">
          <a href="https://github.com/Shailja26code" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-github"></i>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Footer;