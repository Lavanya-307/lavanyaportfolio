import React from 'react';
import { Link } from 'react-router-dom';

const Skills = () => {
  const technicalSkills = [
    { name: 'React.js', level: 90 },
    { name: 'Node.js', level: 85 },
    { name: 'JavaScript (ES6+)', level: 95 },
    { name: 'Express.js', level: 80 },
    { name: 'HTML5/CSS3', level: 90 },
    { name: 'Redux', level: 85 },
  ];

  const toolsAndOthers = [
    'MongoDB', 'REST APIs', 'Bootstrap', 'Tailwind CSS', 'Material UI',
    'Git/GitHub', 'VS Code', 'Postman', 'Axios/Fetch'
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="section-title">
        <h2>Technical Expertise</h2>
        <div className="title-underline"></div>
      </div>

      <div className="skills-container">
        <div className="skills-main-grid">
          <div className="progress-skills-card">
            <h3>Core Proficiency</h3>
            <div className="progress-bars">
              {technicalSkills.map((skill, index) => (
                <div key={index} className="progress-item">
                  <div className="progress-info">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="progress-bg">
                    <div
                      className="progress-fill"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="other-skills-container">
            <div className="tools-card">
              <h3>Tools & Technologies</h3>
              <div className="tags-container">
                {toolsAndOthers.map((tool, index) => (
                  <span key={index} className="skill-tag">{tool}</span>
                ))}
              </div>
              <Link to="/skills-details" className="view-more-btn">View Detailed Skillset →</Link>
            </div>

            <div className="experience-highlights">
              <div className="highlight-card">
                <div className="highlight-icon">🚀</div>
                <h4>Frontend Focus</h4>
                <p>Building high-performance, responsive React applications.</p>
              </div>
              <div className="highlight-card">
                <div className="highlight-icon">⚙️</div>
                <h4>Backend Mastery</h4>
                <p>Developing secure and scalable Node.js/Express APIs.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
