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
                <a href="#hero" onClick={() => setIsMenuOpen(false)}>
                    <img src={logo} alt="Logo" />
                </a>
            </div>

            <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
                <li>
                    <a href="#hero" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                        Home
                    </a>
                </li>
                <li>
                    <a href="#about" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                        About
                    </a>
                </li>
                <li>
                    <a href="#skills" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                        Skills
                    </a>
                </li>
                <li>
                    <a href="#projects" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                        Projects
                    </a>
                </li>
                <li>
                    <a href="#experience" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                        Experience
                    </a>
                </li>
                <li>
                    <a href="#education" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                        Education
                    </a>
                </li>
                <li className="mobile-only">
                    <a href="#contact" className="contact-btn" onClick={() => setIsMenuOpen(false)}>
                        Contact Me
                    </a>
                </li>
            </ul>

            <div className="nav-actions">
                <a href="#contact" className="contact-btn">Contact Me</a>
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
