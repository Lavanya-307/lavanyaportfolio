import React from 'react';
import { Link } from 'react-router-dom';
import meatMain from '../asserts/meat_app.png';
import meat1 from '../asserts/meat_detail_1.png';
import meat2 from '../asserts/meat_detail_2.png';
import saloonMain from '../asserts/saloon.png';
import saloon1 from '../asserts/saloon_detail_1.png';
import saloon2 from '../asserts/saloon_detail_2.png';
import healthMain from '../asserts/healthcare.png';
import health1 from '../asserts/healthcare_detail_1.png';
import health2 from '../asserts/healthcare_detail_2.png';

const projects = [
    {
        id: "earnivo-cuts",
        title: "Earnivo Cuts",
        description: "A comprehensive meat e-commerce solution built with React and Node.js. It features a robust product management system, secure user authentication, and a seamless checkout experience.",
        tech: ["React.js", "Node.js", "Redux Toolkit", "MongoDB", "Express", "Stripe API"],
        images: [meatMain, meat1, meat2],
        features: [
            "Dynamic product catalog with filtering",
            "Secure user authentication (JWT)",
            "Real-time order tracking",
            "Integrated payment gateway",
            "Mobile-responsive design"
        ]
    },
    {
        id: "shyvo-booking",
        title: "Shyvo Booking",
        description: "A specialized salon appointment booking platform that streamlines the relationship between clients and professional stylists.",
        tech: ["React.js", "Context API", "CSS Modules", "Firebase", "Node.js"],
        images: [saloonMain, saloon1, saloon2],
        features: [
            "Interactive booking calendar",
            "Service and stylist selection",
            "Automated email notifications",
            "User profile management",
            "Real-time slot availability"
        ]
    },
    {
        id: "healthcare-portal",
        title: "Healthcare Portal",
        description: "A secure, HIPAA-compliant patient portal designed for modern healthcare providers to manage patient interactions and medical records.",
        tech: ["React.js", "TypeScript", "Tailwind CSS", "Spring Boot", "PostgreSQL"],
        images: [healthMain, health1, health2],
        features: [
            "Secure medical record viewing",
            "Appointment scheduling and history",
            "Direct messaging with providers",
            "Prescription refill requests",
            "Role-based access control"
        ]
    }
];

const Projectdetails = () => {
    return (
        <div className="page-container">
            <Link to="/" className="back-btn">← Back to Home</Link>
            <section className="detail-section">
                <h1>All Projects</h1>

                <div className="all-projects-list">
                    {projects.map((project, index) => (
                        <div key={index} className="project-detail-block" id={project.id}>
                            <div className="project-detail-header">
                                <h2>{project.title}</h2>
                                <div className="project-tech-mini">
                                    {project.tech.slice(0, 3).map((t, i) => (
                                        <span key={i} className="tech-badge">{t}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="project-gallery">
                                {project.images.map((img, imgIndex) => (
                                    <div key={imgIndex} className="gallery-item">
                                        <img src={img} alt={`${project.title} ${imgIndex + 1}`} />
                                    </div>
                                ))}
                            </div>

                            <div className="detail-grid-two">
                                <div className="detail-card">
                                    <h3>Overview</h3>
                                    <p>{project.description}</p>
                                </div>
                                <div className="detail-card">
                                    <h3>Key Features</h3>
                                    <ul className="exp-achievements">
                                        {project.features.map((f, i) => (
                                            <li key={i}>{f}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                            {index < projects.length - 1 && <div className="project-separator"></div>}
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Projectdetails;
