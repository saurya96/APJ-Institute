import React from 'react';
import './Gallery.css';

const Gallery = () => {
  return (
    <main className="gallery">
      <section className="gallery-header">
        <h1>Gallery</h1>
        <p>
          Highlights of campus life, faculty moments, workshops, and student
          achievements.
        </p>
      </section>

      <section className="gallery-grid">
        <article className="gallery-card">
          <div className="gallery-photo">Faculty Portrait</div>
          <div className="gallery-info">
            <span className="gallery-tag">DEAN OF ACADEMICS</span>
            <h3>Dr. Aruna Sharma</h3>
            <p>Ph.D. in Educational Leadership</p>
            <div className="gallery-meta">
              <span><i className="far fa-clock"></i> 25+ Years Experience</span>
              <span><i className="fas fa-briefcase"></i> Policy & Strategy</span>
            </div>
          </div>
        </article>

        <article className="gallery-card">
          <div className="gallery-photo">Faculty Portrait</div>
          <div className="gallery-info">
            <span className="gallery-tag">HOD - RESEARCH</span>
            <h3>Prof. Rajesh Verma</h3>
            <p>M.Tech, IIT Bombay</p>
            <div className="gallery-meta">
              <span><i className="far fa-clock"></i> 12 Years Industry</span>
              <span><i className="fas fa-flask"></i> AI, Data Structures</span>
            </div>
          </div>
        </article>

        <article className="gallery-card">
          <div className="gallery-photo">Faculty Portrait</div>
          <div className="gallery-info">
            <span className="gallery-tag">SENIOR FACULTY</span>
            <h3>Dr. Meera Iyer</h3>
            <p>Ph.D. in Computer Science</p>
            <div className="gallery-meta">
              <span><i className="far fa-clock"></i> 8 Years Teaching</span>
              <span><i className="fas fa-shield-alt"></i> Cyber Security</span>
            </div>
          </div>
        </article>

        <article className="gallery-card">
          <div className="gallery-photo">Faculty Portrait</div>
          <div className="gallery-info">
            <span className="gallery-tag">ASSOCIATE FACULTY</span>
            <h3>Mr. Sanjay Dantewada</h3>
            <p>M.C.A., SET Qualified</p>
            <div className="gallery-meta">
              <span><i className="far fa-clock"></i> 15 Years Expertise</span>
              <span><i className="fas fa-code"></i> Web & Database</span>
            </div>
          </div>
        </article>

        <article className="gallery-card">
          <div className="gallery-photo">Faculty Portrait</div>
          <div className="gallery-info">
            <span className="gallery-tag">SENIOR FACULTY</span>
            <h3>Mrs. Priya Singh</h3>
            <p>M.Sc. Physics (Gold Medalist)</p>
            <div className="gallery-meta">
              <span><i className="far fa-clock"></i> 10 Years Research</span>
              <span><i className="fas fa-atom"></i> Applied Physics</span>
            </div>
          </div>
        </article>

        <article className="gallery-card">
          <div className="gallery-photo">Campus Activity</div>
          <div className="gallery-info">
            <span className="gallery-tag">STUDENT LIFE</span>
            <h3>Health Camp Drive</h3>
            <p>Community outreach and diagnostics support.</p>
            <div className="gallery-meta">
              <span><i className="far fa-calendar"></i> April 2026</span>
              <span><i className="fas fa-heartbeat"></i> Outreach</span>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
};

export default Gallery;
