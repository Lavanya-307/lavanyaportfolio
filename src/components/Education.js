import React from 'react';
import { Link } from 'react-router-dom';

const Education = () => {
  const education = [
    {
      type: "Education",
      title: "Master of Computer Applications",
      institution: "DNR College, Bhimavaram",
      period: "Graduated with 90%",
      description: "Specialized in advanced software development and computer systems."
    },
    {
      type: "Education",
      title: "Bachelor of Science",
      institution: "Aditya Degree College, Bhimavaram",
      period: "Graduated with 88%",
      description: "Foundation in computer science and mathematical principles."
    }
  ];

  return (
    <section id="education" className="experience-section">
      <div className="section-title">
        <h2>Education</h2>
        <div className="title-underline"></div>
      </div>

      <div className="timeline-container">
        {education.map((edu, index) => (
          <div key={index} className="timeline-item education">
            <div className="timeline-dot"></div>
            <div className="timeline-date">{edu.period}</div>
            <div className="timeline-content">
              <h3>{edu.title}</h3>
              <h4>{edu.institution}</h4>
              <p>{edu.description}</p>
              <div className="exp-footer">
                <span className="type-tag">{edu.type}</span>
                <Link to="/education-details" className="view-more-btn">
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

export default Education;
