import React from "react";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <a href="#hero">
          <img src="/Nav-logo.webp" alt="Logo" />
        </a>
      </div>

      <ul className="navbar-links">
        <li><a href="#hero">Home</a></li>
        <li><a href="#gallery">Listing</a></li>  
        <li><a href="#contact">Let's Move</a></li>   
        <li><a href="#about">About Us</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;