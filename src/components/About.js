import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="section-title">
        <h2>About Me</h2>
        <div className="title-underline"></div>
      </div>

      <div className="about-container">
        <div className="about-content">
          <div className="bio-card">
            <h3>Professional Summary</h3>
            <p>
              Full Stack Developer with 5+ years of experience delivering scalable and user-centric web applications. 
              Skilled in React.js, Node.js, and REST APIs, with proven expertise in building responsive UIs, 
              secure backends, and high-performing systems.
            </p>
            <Link to="/about-details" className="view-more-btn">View Full Biography →</Link>
          </div>

          <div className="skills-grid">
            <div className="skill-category">
              <h4>Frontend</h4>
              <p>React.js, Redux, JavaScript (ES6+), HTML5, CSS3, Bootstrap, Tailwind</p>
            </div>
            <div className="skill-category">
              <h4>Backend</h4>
              <p>Node.js, Express.js, REST APIs</p>
            </div>
            <div className="skill-category">
              <h4>Databases</h4>
              <p>MongoDB</p>
            </div>
            <div className="skill-category">
              <h4>Tools</h4>
              <p>Git/GitHub,VS Code</p>
            </div>
          </div>
        </div>

        <div className="about-stats">
          <div className="stat-card">
            <span className="stat-number">5+</span>
            <span className="stat-label">Years of Experience</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">4+</span>
            <span className="stat-label">Key Projects</span>
          </div>
          <div className="education-box">
            <h3>Education</h3>
            <div className="edu-item">
              <strong>MCA (90%)</strong>
              <span>DNR College, Bhimavaram</span>
            </div>
            <div className="edu-item">
              <strong>BSc (88%)</strong>
              <span>Aditya Degree College, Bhimavaram</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
