import React from 'react';
import '../styles/Footer.css';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYelp } from 'react-icons/fa';

const Footer = () => (
  <footer className="main-footer">
    <div className="footer-content">
        
      <div className="social-links">
        <a href="https://www.facebook.com/MarciHomes/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
          <FaFacebookF className="social-icon" />
        </a>
        <a href="https://www.instagram.com/marciandlauren_nvrealtors/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <FaInstagram className="social-icon" />
        </a>
        <a href="https://www.linkedin.com/in/marci-metzger-30642496/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <FaLinkedinIn className="social-icon" />
        </a>
        <a href="https://www.yelp.com/biz/marci-metzger-the-ridge-realty-pahrump" target="_blank" rel="noopener noreferrer" aria-label="Yelp">
          <FaYelp className="social-icon" />
        </a>
      </div>
      
      <p className="footer-text">
        © {new Date().getFullYear()} The Ridge Realty Group. All rights reserved.
      </p>

      <p className="footer-tagline">
        Built with integrity and market expertise.
      </p>
    </div>
  </footer>
);

export default Footer;