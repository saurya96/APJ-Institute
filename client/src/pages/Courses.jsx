import React from 'react';
import './Courses.css';

const Courses = () => {
  return (
    <main className="courses">
      <section className="courses-header">
        <h1>Academic Programs</h1>
        <p>
          Empowering the youth through excellence in healthcare education.
          Explore our comprehensive course catalog designed for professional
          success.
        </p>
      </section>

      <section className="courses-filters">
        <div className="filter-bar">
          <div className="filter-input">
            <i className="fas fa-search"></i>
            Search courses (e.g. BMLT)
          </div>
          <span className="filter-pill active">All Courses</span>
          <span className="filter-pill">Medical Lab</span>
          <span className="filter-pill">Pharmacy</span>
          <span className="filter-pill">Allied Health</span>
        </div>
      </section>

      <section className="courses-grid">
        <article className="course-card">
          <div className="course-image">
            <span>Enrolling</span>
          </div>
          <div className="course-body">
            <h3>BMLT - Bachelor of Medical Lab Technology</h3>
            <div className="course-meta">
              <span><i className="far fa-clock"></i> Duration: 3 Years</span>
              <span><i className="far fa-id-card"></i> Eligibility: 10+2 (Science)</span>
              <span><i className="fas fa-rupee-sign"></i> Fees: 45,000 / Year</span>
            </div>
          </div>
          <div className="course-actions">
            <button>Apply Now</button>
            <button className="secondary">View Details</button>
          </div>
        </article>

        <article className="course-card">
          <div className="course-image">
            <span>New Batch</span>
          </div>
          <div className="course-body">
            <h3>DMLT - Diploma in Medical Lab Technology</h3>
            <div className="course-meta">
              <span><i className="far fa-clock"></i> Duration: 2 Years</span>
              <span><i className="far fa-id-card"></i> Eligibility: 10+2</span>
              <span><i className="fas fa-rupee-sign"></i> Fees: 35,000 / Year</span>
            </div>
          </div>
          <div className="course-actions">
            <button>Apply Now</button>
            <button className="secondary">View Details</button>
          </div>
        </article>

        <article className="course-card">
          <div className="course-image">
            <span>Popular</span>
          </div>
          <div className="course-body">
            <h3>Diploma in Pharmacy</h3>
            <div className="course-meta">
              <span><i className="far fa-clock"></i> Duration: 2 Years</span>
              <span><i className="far fa-id-card"></i> Eligibility: 10+2 (PCB)</span>
              <span><i className="fas fa-rupee-sign"></i> Fees: 60,000 / Year</span>
            </div>
          </div>
          <div className="course-actions">
            <button>Apply Now</button>
            <button className="secondary">View Details</button>
          </div>
        </article>
      </section>
    </main>
  );
};

export default Courses;
