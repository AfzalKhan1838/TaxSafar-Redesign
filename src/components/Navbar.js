import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "./style.css";


function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      
      {/* Logo */}
      <h2 className="logo">TaxSafar</h2>

      {/* Hamburger Icon */}
      <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Nav Links */}
      <ul className={isOpen ? "nav-links active" : "nav-links"}>
        <li><a href="#home">Home</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      {/* CTA Button */}
      <button className="btn-primary">Get Started</button>

    </nav>
  );
}

export default Navbar;