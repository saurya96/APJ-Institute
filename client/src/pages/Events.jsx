import React from 'react';
import './Events.css';

const Events = () => {
  return (
    <main className="news">
      <section className="news-hero">
        <div className="news-hero-inner">
          <div>
            <h1>News & Announcements</h1>
            <p>
              Stay updated with campus updates, admission notices, and student
              activities throughout the year.
            </p>
            <div className="news-actions">
              <button className="primary">View All Updates</button>
              <button className="secondary">Subscribe</button>
            </div>
          </div>
          <div className="news-card">
            <h3>Latest Notice</h3>
            <span><i className="fas fa-bullhorn"></i> Admissions open for 2026</span>
            <span><i className="far fa-calendar"></i> Updated: May 18, 2026</span>
          </div>
        </div>
      </section>

      <section className="news-feed">
        <span>UPDATES</span>
        <h2>Campus News Feed</h2>
        <div className="news-grid">
          <article className="news-item">
            <div className="news-meta">
              <span>Admissions</span>
              <span>May 12, 2026</span>
            </div>
            <h4>Entrance counseling schedule released</h4>
            <p>
              Counseling slots are now available for BMLT and DMLT applicants.
              Book your slot with the admissions helpdesk.
            </p>
          </article>
          <article className="news-item">
            <div className="news-meta">
              <span>Events</span>
              <span>May 08, 2026</span>
            </div>
            <h4>Guest lecture on clinical diagnostics</h4>
            <p>
              Industry experts will cover modern lab techniques and diagnostic
              workflows in the main auditorium.
            </p>
          </article>
          <article className="news-item">
            <div className="news-meta">
              <span>Campus</span>
              <span>May 02, 2026</span>
            </div>
            <h4>New lab equipment installed</h4>
            <p>
              Upgraded biochemistry and pathology equipment is now available for
              student practical sessions.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
};

export default Events;
