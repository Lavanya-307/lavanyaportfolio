import React from 'react';
import { Link } from 'react-router-dom';

const Aboutpage = () => {
  return (
    <div className="page-container">
      <Link to="/" className="back-btn">← Back to Home</Link>
      <section className="detail-section">
        <h1 className="reveal fade-up">About Me - Full Story</h1>
        <div className="detail-content reveal fade-left">
          <div className="detail-card">
            <h3>Who I Am</h3>
            <p>
              I am a passionate Full Stack Developer with over 5 years of experience in the tech industry. 
              My journey started with a fascination for how things work on the web, which led me to pursue 
              a Master's in Computer Applications.
            </p>
            <p>
              Throughout my career, I've worked on diverse projects ranging from e-commerce platforms to 
              secure healthcare portals. I believe in writing clean, maintainable code and always 
              prioritizing the end-user experience.
            </p>
          </div>
          
          <div className="detail-card">
            <h3>My Philosophy</h3>
            <p>
              I believe that technology should be a tool to solve real-world problems. 
              Whether it's optimizing a page load speed or building a complex state management 
              system, my goal is always to create something that is both functional and beautiful.
            </p>
          </div>

          <div className="detail-card">
            <h3>Personal Interests</h3>
            <p>
              When I'm not coding, you can find me exploring new technologies, contributing to 
              open-source projects, or sharing my knowledge with the developer community. 
              I am a lifelong learner and always looking for new challenges.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Aboutpage;
