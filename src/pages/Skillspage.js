import React from 'react';
import { Link } from 'react-router-dom';

const Skillspage = () => {
  const allSkills = [
    {
      category: "Frontend Development",
      items: ["React.js (v18+)", "Redux Toolkit", "Context API", "JavaScript (ES6+)",  "HTML5 & Semantic HTML", "CSS3 ", "Tailwind CSS", "Bootstrap", "Material UI"]
    },
    {
      category: "Backend & Databases",
      items: ["Node.js", "Express.js", "RESTful API Design", "Authentication (JWT/OAuth)", "MongoDB"]
    },
    {
      category: "Tools & DevOps",
      items: ["Git & GitHub", "VS Code", "Postman", "Chrome DevTools", "Jira", "NPM/Yarn",  "Netlify/Vercel Deployment"]
    },
    {
      category: "Soft Skills",
      items: ["Problem Solving", "Team Collaboration", "Agile/Scrum", "Code Review", "Technical Documentation"]
    }
  ];

  return (
    <div className="page-container">
      <Link to="/" className="back-btn">← Back to Home</Link>
      <section className="detail-section">
        <h1>Technical Skillset</h1>
        <div className="skills-detailed-grid">
          {allSkills.map((skillGroup, index) => (
            <div key={index} className="skill-detail-card">
              <h3>{skillGroup.category}</h3>
              <ul className="skill-list">
                {skillGroup.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Skillspage;
