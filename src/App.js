import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './common/Navbar';
import Main from './main';
import Aboutpage from './pages/Aboutpage';
import Skillspage from './pages/Skillspage';
import Experience from './pages/Experience';
import Educationdetails from './pages/Educationdetails';
import Contactpage from './pages/Contactpage';
import Projectdetails from './pages/Projectdetails';
import ScrollToTop from './common/ScrollToTop';
import './App.css';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/about-details" element={<Aboutpage />} />
          <Route path="/skills-details" element={<Skillspage />} />
          <Route path="/experience-details" element={<Experience />} />
          <Route path="/education-details" element={<Educationdetails />} />
          <Route path="/contact-details" element={<Contactpage />} />
          <Route path="/projects-details" element={<Projectdetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
