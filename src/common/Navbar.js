import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import logo from '../asserts/logo.jpg';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="nav-logo">
                <Link to="/" onClick={() => setIsMenuOpen(false)}>
                    <img src={logo} alt="Logo" />
                </Link>
            </div>

            <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
                <li>
                    <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                        Home
                    </Link>
                </li>
                <li>
                    <Link to="/about-details" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                        About
                    </Link>
                </li>
                <li>
                    <Link to="/education-details" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                        Education
                    </Link>
                </li>
                <li>
                    <Link to="/skills-details" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                        Skills
                    </Link>
                </li>
                <li>
                    <Link to="/projects-details" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                        Projects
                    </Link>
                </li>
                <li>
                    <Link to="/experience-details" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                        Experience
                    </Link>
                </li>
                <li className="mobile-only">
                    <Link to="/contact-details" className="contact-btn" onClick={() => setIsMenuOpen(false)}>
                        Contact Me
                    </Link>
                </li>
            </ul>

            <div className="nav-actions">
                <Link to="/contact-details" className="contact-btn">Contact Me</Link>
                <div className={`menu-toggle ${isMenuOpen ? 'open' : ''}`} onClick={toggleMenu}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
