import React from 'react';
import './Faculty.css';

const Faculty = () => {
  return (
    <main className="faculty">
      <section className="faculty-header">
        <h1>Our Distinguished Faculty</h1>
        <p>
          Meet the intellectual pillars of APJ Institute. Our academic staff
          brings decades of combined experience and scholarly excellence to
          empower the next generation of leaders.
        </p>
      </section>

      <section className="faculty-grid">
        <article className="faculty-card">
          <div className="faculty-photo">Faculty Portrait</div>
          <div className="faculty-info">
            <span className="faculty-role">DEAN OF ACADEMICS</span>
            <h3>Dr. Aruna Sharma</h3>
            <p>Ph.D. in Educational Leadership</p>
            <div className="faculty-meta">
              <span><i className="far fa-clock"></i> 25+ Years Experience</span>
              <span><i className="fas fa-briefcase"></i> Policy & Strategy</span>
            </div>
          </div>
        </article>

        <article className="faculty-card">
          <div className="faculty-photo">Faculty Portrait</div>
          <div className="faculty-info">
            <span className="faculty-role">HEAD OF RESEARCH</span>
            <h3>Prof. Rajesh Verma</h3>
            <p>M.Tech, IIT Bombay</p>
            <div className="faculty-meta">
              <span><i className="far fa-clock"></i> 12 Years Industry</span>
              <span><i className="fas fa-flask"></i> AI, Data Structures</span>
            </div>
          </div>
        </article>

        <article className="faculty-card">
          <div className="faculty-photo">Faculty Portrait</div>
          <div className="faculty-info">
            <span className="faculty-role">SENIOR FACULTY</span>
            <h3>Dr. Meera Iyer</h3>
            <p>Ph.D. in Computer Science</p>
            <div className="faculty-meta">
              <span><i className="far fa-clock"></i> 8 Years Teaching</span>
              <span><i className="fas fa-shield-alt"></i> Cyber Security</span>
            </div>
          </div>
        </article>

        <article className="faculty-card">
          <div className="faculty-photo">Faculty Portrait</div>
          <div className="faculty-info">
            <span className="faculty-role">ASSOCIATE FACULTY</span>
            <h3>Mr. Sanjay Dantewada</h3>
            <p>M.C.A., SET Qualified</p>
            <div className="faculty-meta">
              <span><i className="far fa-clock"></i> 15 Years Expertise</span>
              <span><i className="fas fa-code"></i> Web & Database</span>
            </div>
          </div>
        </article>

        <article className="faculty-card">
          <div className="faculty-photo">Faculty Portrait</div>
          <div className="faculty-info">
            <span className="faculty-role">SENIOR FACULTY</span>
            <h3>Mrs. Priya Singh</h3>
            <p>M.Sc. Physics (Gold Medalist)</p>
            <div className="faculty-meta">
              <span><i className="far fa-clock"></i> 10 Years Research</span>
              <span><i className="fas fa-atom"></i> Applied Physics</span>
            </div>
          </div>
        </article>

        <article className="faculty-card">
          <div className="faculty-photo">Faculty Portrait</div>
          <div className="faculty-info">
            <span className="faculty-role">ASSISTANT FACULTY</span>
            <h3>Ms. Neha Patel</h3>
            <p>M.Sc. Medical Microbiology</p>
            <div className="faculty-meta">
              <span><i className="far fa-clock"></i> 6 Years Experience</span>
              <span><i className="fas fa-vial"></i> Microbiology</span>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
};

export default Faculty;
