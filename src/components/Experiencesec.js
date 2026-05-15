import React from 'react';
import { Link } from 'react-router-dom';

const Experiencesec = () => {
  const experiences = [
    {
      type: "Work",
      title: "React.js Developer",
      company: "Abilio IT Solutions",
      period: "Apr 2025 - Present",
      description: "Optimizing responsive React applications and integrating robust REST APIs with improved error handling."
    },
    {
      type: "Work",
      title: "Software Engineer",
      company: "Millenum Intech Pvt ltd",
      period: "Feb 2021 - Mar 2025",
      description: "Developed scalable web applications and conducted manual testing for quality assurance."
    }
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="section-title">
        <h2>Journey & Experience</h2>
        <div className="title-underline"></div>
      </div>

      <div className="timeline-container">
        {experiences.map((exp, index) => (
          <div key={index} className={`timeline-item ${exp.type.toLowerCase()}`}>
            <div className="timeline-dot"></div>
            <div className="timeline-date">{exp.period}</div>
            <div className="timeline-content">
              <h3>{exp.title}</h3>
              <h4>{exp.company}</h4>
              <p>{exp.description}</p>
              <div className="exp-footer">
                <span className="type-tag">{exp.type}</span>
                <Link
                  to={exp.type === "Work" ? "/experience-details" : "/education-details"}
                  className="view-more-btn"
                >
                  Details →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experiencesec;
