import React from 'react';
import './About.css';

const About = () => {
  return (
    <main className="about">
      <section className="about-hero">
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content">
          <h1>About APJ Institute</h1>
          <p>
            Cultivating excellence, empowering minds, and building the future of
            healthcare education in Kanker.
          </p>
        </div>
      </section>

      <section className="about-body">
        <div className="about-card">
          <h2>Our Legacy &amp; Overview</h2>
          <p>
            APJ Institute stands as a beacon of higher learning with a vision of
            accessible, high-quality technical and professional education. We
            focus on bridging the gap between academic theory and clinical
            practice.
          </p>
          <p>
            With modern labs, industry-aligned training, and active mentorship,
            students develop the skills and confidence needed for real-world
            healthcare roles.
          </p>
        </div>

        <div className="about-card about-mission">
          <h3>Mission</h3>
          <p>
            To empower students through innovative education, hands-on training,
            and a supportive learning environment that prepares them for
            meaningful careers in healthcare.
          </p>
        </div>
      </section>
    </main>
  );
};

export default About;
