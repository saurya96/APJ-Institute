import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-top">
        <div className="contact-info">
          <span><i className="fas fa-envelope"></i> apjinstitutekanker@gmail.com</span>
          <span><i className="fas fa-phone-alt"></i> +91-7000552999</span>
          <span><i className="fas fa-phone-alt"></i> +91-7000552999</span>
        </div>
      </div>
      <div className="header-main">
        <div className="logo">
          <img src="/path/to/logo.png" alt="APJ Institute Kanker" />
        </div>
        <nav className="nav-menu">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li className="dropdown">
              <Link to="/courses">Courses <i className="fas fa-chevron-down"></i></Link>
              <ul className="dropdown-menu">
                <li><Link to="/courses/course1">Course 1</Link></li>
                <li><Link to="/courses/course2">Course 2</Link></li>
              </ul>
            </li>
            <li><Link to="/admission">Admission</Link></li>
            <li><Link to="/news">News & Announcements</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/facilities">Facilities</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
        <div className="enquire-now">
          <button>ENQUIRE NOW</button>
        </div>
      </div>
    </header>
  );
};

export default Header;