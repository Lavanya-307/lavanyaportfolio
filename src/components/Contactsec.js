import React from 'react';

const Contactsec = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="section-title">
        <h2>Get In Touch</h2>
        <div className="title-underline"></div>
      </div>

      <div className="contact-container">
        <div className="contact-info reveal fade-left">
          <h3>Let's collaborate on your next big idea!</h3>
          <p>I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.</p>
          
          <div className="contact-details">
            <div className="contact-item">
              <div className="icon">📧</div>
              <div className="text">
                <span>Email:</span>
                <a href="mailto:lavanyapolnati7@gmail.com">lavanyapolnati7@gmail.com</a>
              </div>
            </div>
            <div className="contact-item">
              <div className="icon">📱</div>
              <div className="text">
                <span>Phone</span>
                <a href="tel:+916281285669">+91 6281285669</a>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-container reveal zoom-in">
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <input type="text" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Your Email" required />
            </div>
            <div className="form-group">
              <textarea placeholder="Your Message" rows="5" required></textarea>
            </div>
            <button type="submit" className="primary-cta">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contactsec;
