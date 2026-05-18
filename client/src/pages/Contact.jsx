import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <main className="contact">
      <section className="contact-hero">
        <div className="contact-hero-inner">
          <h1>Contact Us</h1>
          <p>
            We are here to help with admissions, course details, and campus
            visits. Reach out to our team for guidance.
          </p>
        </div>
      </section>

      <section className="contact-body">
        <div className="contact-card">
          <h3>Contact Details</h3>
          <div className="contact-list">
            <span><i className="fas fa-map-marker-alt"></i> APJ Institute, Kanker</span>
            <span><i className="fas fa-envelope"></i> apjinstitutekanker@gmail.com</span>
            <span><i className="fas fa-phone-alt"></i> +91-7000552999</span>
            <span><i className="far fa-clock"></i> 10:00 AM - 5:00 PM</span>
          </div>
        </div>
        <div className="contact-card">
          <h3>Send a Message</h3>
          <form className="contact-form">
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Email Address" />
            <input type="text" placeholder="Phone Number" />
            <textarea placeholder="How can we help you?"></textarea>
            <button type="button">Submit</button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Contact;
