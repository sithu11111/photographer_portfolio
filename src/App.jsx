import React from 'react'
import Nav from './components/Nav';
import HeroSection from './components/HeroSection';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App = () => {
  return (
      <div className=' h-[2000px]'>
        <Nav />
        <HeroSection />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Contact />
        <Footer />
      </div>
  );
}

export default App
