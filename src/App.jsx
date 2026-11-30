import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';
import './App.css';

function App() {
  const { scrollYProgress } = useScroll();
  const navbarRef = useRef(null);
  const navBgOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  useEffect(() => {
    const handleScroll = () => {
      if (navbarRef.current) {
        const scrolled = window.scrollY > 50;
        navbarRef.current.style.background = scrolled 
          ? 'rgba(250, 250, 250, 0.95)' 
          : 'transparent';
        navbarRef.current.style.backdropFilter = scrolled ? 'blur(20px)' : 'none';
        navbarRef.current.style.borderBottom = scrolled ? '1px solid var(--border)' : 'none';
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Navbar ref={navbarRef} style={{ opacity: navBgOpacity }} />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </motion.div>
  );
}

export default App;