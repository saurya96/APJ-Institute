import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-left">
          <div className="hero-pill">Now 6 career-building courses</div>
          <h1>Healthcare courses with strong career support</h1>
          <p>
            Modern labs, hostel facilities, counseling support, and job guidance
            to launch your career in allied health.
          </p>
          <div className="hero-courses">
            <div className="course-card">
              <span className="course-code">BMLT</span>
              <span className="course-name">Bachelor of Medical Lab Technology</span>
            </div>
            <div className="course-card">
              <span className="course-code">DMLT</span>
              <span className="course-name">Diploma in Medical Lab Technology</span>
            </div>
            <div className="course-card">
              <span className="course-code">OA</span>
              <span className="course-name">Ophthalmic Assistant</span>
            </div>
            <div className="course-card">
              <span className="course-code">D.PHARM</span>
              <span className="course-name">Diploma in Pharmacy</span>
            </div>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-badge">
            <i className="fas fa-check"></i> Modern labs & hostel
          </div>
          <div className="hero-badge">
            <i className="fas fa-check"></i> Counseling support
          </div>
          <div className="hero-badge">
            <i className="fas fa-check"></i> Job guidance
          </div>
          <div className="hero-figure">
            <div className="hero-figure-inner">
              <div className="hero-figure-glow"></div>
              <div className="hero-figure-placeholder">Doctor</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;