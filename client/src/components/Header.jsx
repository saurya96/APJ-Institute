import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-top">
        <div className="header-top-inner">
          <span>
            <i className="fas fa-envelope"></i>
            apjinstitutekanker@gmail.com
          </span>
          <span>
            <i className="fas fa-phone-alt"></i>
            +91-7000552999
          </span>
          <span>
            <i className="fas fa-phone-alt"></i>
            +91-7000552999
          </span>
        </div>
      </div>
      <div className="header-main">
        <div className="logo">
          <div className="logo-mark">APJ</div>
          <div className="logo-text">
            <div className="logo-title">APJ Institute</div>
            <div className="logo-subtitle">Kanker</div>
          </div>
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
            <li><Link to="/admissions">Admission</Link></li>
            <li><Link to="/events">News & Announcements</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/faculty">Facilities</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
        <div className="enquire-now">
          <button>
            ENQUIRE
            <span>NOW</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;