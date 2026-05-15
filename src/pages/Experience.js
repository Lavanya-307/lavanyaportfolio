import React from 'react';
import { Link } from 'react-router-dom';

const Experience = () => {
  const workHistory = [
    {
      company: "Abilio IT Solutions",
      role: "React.js Developer",
      period: "Apr 2025 - Present",
      location: "Hyderabad, India",
      achievements: [
        "Built and optimized responsive React.js 18 applications, improving page load speed by 30%.",
        "Integrated REST APIs using Axios/Fetch with robust error handling, reducing API downtime by 40%.",
        "Implemented error boundaries and memory leak fixes, increasing app stability by 25%.",
        "Collaborated with design teams for pixel-perfect UI, ensuring cross-device compatibility."
      ]
    },
    {
      company: "Millenum Intech Pvt ltd",
      role: "Software Engineer",
      period: "Feb 2021 - Mar 2025",
      location: "Chennai, India",
      achievements: [
        "3+ years of experience as a React JS Developer.",
        "Developed responsive and scalable web applications using React.js.",
        "Experienced in Manual Testing (Functional, Regression, Smoke Testing).",
        "Proficient in API integration, state management, and frontend optimization."
      ]
    }
  ];

  return (
    <div className="page-container">
      <Link to="/" className="back-btn">← Back to Home</Link>
      <section className="detail-section">
        <h1>Professional Experience</h1>
        <div className="experience-detailed-list">
          {workHistory.map((job, index) => (
            <div key={index} className="exp-detail-card">
              <div className="exp-header">
                <h2>{job.role}</h2>
                <span className="exp-period">{job.period}</span>
              </div>
              <h3 className="exp-company">{job.company} | {job.location}</h3>
              <ul className="exp-achievements">
                {job.achievements.map((item, i) => (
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

export default Experience;
