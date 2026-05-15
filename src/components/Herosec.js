import React from 'react';
import heroImg from '../asserts/heroimg.avif';
import cvFile from '../asserts/KLJ7.pdf';

const Herosec = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <h2 className="hero-subtitle">Hello, I'm</h2>
        <h1 className="hero-title">Lavanya Jyothi</h1>
        <p className="hero-description">
          A creative developer specializing in building modern, high-performance web applications that deliver exceptional user experiences.
        </p>

        <div className="hero-ctas">
          <button className="primary-cta">View My Work</button>
          <a href={cvFile} download="Lavanya_Jyothi_CV.pdf" className="secondary-cta">Download CV</a>
        </div>

        <div className="hero-socials">
          <a href="https://www.linkedin.com/in/lavanya-kodavati-7030043b5" target="_blank" rel="noopener noreferrer" className="social-link" title="LinkedIn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
          <a href="mailto:lavanyapolnati7@gmail.com" className="social-link" title="Email">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
          </a>
        </div>
      </div>

      <div className="hero-image-container">
        <div className="image-blob">
          <img src={heroImg} alt="Hero illustration" />
        </div>
        <div className="image-decorator decorator-1"></div>
        <div className="image-decorator decorator-2"></div>
      </div>
    </section>
  );
};

export default Herosec;
