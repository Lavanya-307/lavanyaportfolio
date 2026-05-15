import React from 'react';
import { Link } from 'react-router-dom';
import meatAppImg from '../asserts/meat_app.png';
import saloonImg from '../asserts/saloon.png';
import healthcareImg from '../asserts/healthcare.png';

const Projectssec = () => {
  const projects = [
    {
      id: "earnivo-cuts",
      title: "Earnivo Cuts",
      description: "A responsive meat e-commerce web application with reusable component architecture and secure authentication.",
      tech: ["React.js", "Node.js", "Redux", "MongoDB"],
      image: meatAppImg,
    },
    {
      id: "shyvo-booking",
      title: "Shyvo Booking",
      description: "A salon booking platform featuring real-time slot availability and automated confirmation systems.",
      tech: ["React.js", "REST APIs", "Context API", "CSS3"],
      image: saloonImg,
    },
    {
      id: "healthcare-portal",
      title: "Healthcare Portal",
      description: "HIPAA-compliant patient portal for medical record viewing and secure role-based access control.",
      tech: ["React.js", "Hooks", "Lazy Loading", "Tailwind CSS"],
      image: healthcareImg,
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="section-title">
        <h2>Featured Projects</h2>
        <div className="title-underline"></div>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-image">
              <img src={project.image} alt={project.title} />
              <div className="project-overlay">
                <Link to="/projects-details" className="demo-link">View Details</Link>
              </div>
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-badge">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projectssec;
