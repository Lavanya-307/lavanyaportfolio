import React from 'react';
import { Link } from 'react-router-dom';

const Contactpage = () => {
  return (
    <div className="page-container">
      <Link to="/" className="back-btn">← Back to Home</Link>
      <section className="detail-section">
        <h1>Contact Information</h1>
        <div className="detail-content">
          <div className="detail-card">
            <h3>Reach Out Directly</h3>
            <p>I'm always looking for new opportunities and collaborations. Feel free to contact me through any of the following channels:</p>
            
            <div className="contact-info-list">
              <div className="info-item">
                <span className="info-label">Email:</span>
                <a href="mailto:lavanyapolnati7@gmail.com" className="info-value">lavanyapolnati7@gmail.com</a>
              </div>
              <div className="info-item">
                <span className="info-label">Phone:</span>
                <a href="tel:+916281285669" className="info-value">+91 6281285669</a>
              </div>
              <div className="info-item">
                <span className="info-label">LinkedIn:</span>
                <a href="https://www.linkedin.com/in/lavanya-kodavati-7030043b5" target="_blank" rel="noopener noreferrer" className="info-value">Lavanya Jyothi (LinkedIn)</a>
              </div>
              <div className="info-item">
                <span className="info-label">Location:</span>
                <span className="info-value">Hyderabad, India</span>
              </div>
            </div>
          </div>

          <div className="detail-card">
            <h3>Availability</h3>
            <p>I'm typically available for meetings and calls between 10:00 AM and 6:00 PM IST. I strive to respond to all inquiries within 24 hours.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contactpage;
