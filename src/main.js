import React from 'react';
import Herosec from './components/Herosec';
import About from './components/About';
import Skills from './components/Skills';
import Projectssec from './components/Projectssec';
import Experiencesec from './components/Experiencesec';
import Education from './components/Education';
import Contactsec from './components/Contactsec';
import useScrollReveal from './common/useScrollReveal';

const Main = () => {
  useScrollReveal();
  return (
    <main>
      <Herosec />
      <About />
      <Skills />
      <Projectssec />
      <Experiencesec />
      <Education />
      <Contactsec />
    </main>
  );
};

export default Main;
