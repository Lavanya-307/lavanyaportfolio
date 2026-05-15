import React from 'react';
import { Link } from 'react-router-dom';

const Educationdetails = () => {
  const education = [
    {
      Degree: "Master of Computer Applications (MCA)",
      Institution: "DNR College",
      Place:" Bhimavaram,West Godavari",
      Grade: "90% Aggregate",
      Details: "Focused on advanced software engineering, database management systems, and web technologies. Completed a major project on 'Secure E-commerce Systems'."
    },
    {
      Degree: "Bachelor of Science (BSc)",
      Institution: "Aditya Degree College",
      Place:" Bhimavaram,West Godavari",
      Grade: "88% Aggregate",
      Details: "Foundational studies in Computer Science, Mathematics, and Physics. Developed strong logical and analytical skills."
    },
    {
      Degree: "Intermediate",
      Institution: "Aditya Junior College",
      Place:"Bhimavaram,West Godavari",
      Grade: "90% Aggregate",
      Details: "Mathematics,Physics and Chemistry."
    },
    {
      Degree: "Board of Secondary Education(10th)",
      Institution: "DNRZP High School",
      Place:"Anakoderu,Bhimavaram,West Godavari",
      Grade: "88% Aggregate",
      Details: "Foundational studies in Computer Science, Mathematics, and Physics. Developed strong logical and analytical skills."
    }
  ];

  return (
    <div className="page-container">
      <Link to="/" className="back-btn">← Back to Home</Link>
      <section className="detail-section">
        <h1>Educational Background</h1>
        <div className="education-detailed-grid">
          {education.map((edu, index) => (
            <div key={index} className="edu-detail-card">
              <h3>{edu.Degree}</h3>
              <p className="edu-inst">{edu.Institution}</p>
              <p className="edu-place">{edu.Place}</p>
              <span className="edu-grade">{edu.Grade}</span>
              <p className="edu-desc">{edu.Details}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Educationdetails;
