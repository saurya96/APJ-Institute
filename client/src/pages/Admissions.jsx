import React from 'react';
import './Admissions.css';

const Admissions = () => {
  return (
    <main className="admissions">
      <section className="admissions-hero">
        <div className="admissions-hero-inner">
          <div>
            <h1>Secure Your Future at APJ Institute</h1>
            <p>
              Join a community of innovators and leaders. Admissions are open
              for allied health and paramedical programs.
            </p>
            <div className="hero-actions">
              <button className="primary">Start Application</button>
              <button className="secondary">Download Brochure</button>
            </div>
          </div>
          <div className="admissions-card">
            <h3>Admissions Helpdesk</h3>
            <span><i className="fas fa-phone-alt"></i> +91 7000552999</span>
            <span><i className="fas fa-envelope"></i> apjinstitutekanker@gmail.com</span>
          </div>
        </div>
      </section>

      <section className="process">
        <span>THE JOURNEY</span>
        <h2>Admission Process Guide</h2>
        <div className="process-grid">
          <div className="process-card">
            <div className="step">01</div>
            <h4>Online Registration</h4>
            <p>Create your profile and submit basic details to begin.</p>
          </div>
          <div className="process-card">
            <div className="step">02</div>
            <h4>Document Upload</h4>
            <p>Upload mark sheets, ID proof, and recent photographs.</p>
          </div>
          <div className="process-card">
            <div className="step">03</div>
            <h4>Entrance Test</h4>
            <p>Appear for the admission test or counseling session.</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Admissions;
