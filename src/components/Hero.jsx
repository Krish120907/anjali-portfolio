import { motion } from 'framer-motion';
import { FaCode, FaRocket, FaGithub, FaEnvelope, FaLinkedin } from 'react-icons/fa';

function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  const floatingVariants = {
    animate: {
      y: [0, -15, 0],
      rotate: [0, 2, 0, -2, 0],
      transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' }
    }
  };

  const scrollVariants = {
    animate: {
      y: [0, 10, 0],
      transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <motion.div 
          className="blob blob-1" 
          animate={{ 
            scale: [1, 1.1, 1],
            borderRadius: ['60% 40% 30% 70% / 60% 30% 70% 40%', '40% 60% 70% 30% / 40% 70% 30% 60%', '60% 40% 30% 70% / 60% 30% 70% 40%']
          }} 
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div 
          className="blob blob-2" 
          animate={{ 
            scale: [1, 1.05, 1],
            borderRadius: ['40% 60% 70% 30% / 40% 70% 30% 60%', '60% 40% 30% 70% / 60% 30% 70% 40%', '40% 60% 70% 30% / 40% 70% 30% 60%']
          }} 
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
        />
        <motion.div 
          className="blob blob-3" 
          animate={{ 
            scale: [1, 1.08, 1],
            borderRadius: ['70% 30% 40% 60% / 70% 30% 40% 60%', '30% 70% 60% 40% / 30% 70% 60% 40%', '70% 30% 40% 60% / 70% 30% 40% 60%']
          }} 
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>

      <div className="hero-content">
        <motion.div 
          className="hero-main"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-badge" variants={itemVariants}>
            <span className="badge-dot" />
            B.Tech Computer Engineering Student
          </motion.div>

          <motion.h1 className="hero-title" variants={itemVariants}>
            Anjali 
            <span className="highlight">Bhausaheb Dhawade</span>
          </motion.h1>

          <motion.p className="hero-subtitle" variants={itemVariants}>
            Passionate about programming, software development, and innovation. 
            Building solutions that make an impact through code.
          </motion.p>

          <motion.div className="hero-stats" variants={itemVariants}>
            <motion.div 
              className="stat"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="stat-number">2</span>
              <span className="stat-label">Projects</span>
            </motion.div>
            <motion.div 
              className="stat"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="stat-number">3</span>
              <span className="stat-label">Languages</span>
            </motion.div>
            <motion.div 
              className="stat"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="stat-number">1</span>
              <span className="stat-label">Competition Win</span>
            </motion.div>
          </motion.div>

          <motion.div className="hero-actions" variants={itemVariants}>
            <motion.a 
              href="#projects"
              className="btn btn-primary"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaRocket size={18} />
              View Projects
            </motion.a>
            <motion.a 
              href="#contact"
              className="btn btn-secondary"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaEnvelope size={18} />
              Get In Touch
            </motion.a>
          </motion.div>

          <motion.div className="hero-social" variants={itemVariants}>
            <motion.a 
              href="https://github.com/anjali-d12" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-btn"
              whileHover={{ scale: 1.2, y: -3, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaGithub size={20} />
            </motion.a>
            <motion.a 
              href="mailto:dhawadeanjali59@gmail.com"
              className="social-btn"
              whileHover={{ scale: 1.2, y: -3, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaEnvelope size={20} />
            </motion.a>
            <motion.a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-btn"
              whileHover={{ scale: 1.2, y: -3, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaLinkedin size={20} />
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div 
          className="hero-visual"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
        >
          <motion.div className="code-window" animate={floatingVariants}>
            <div className="window-header">
              <div className="window-controls">
                <span className="control close" />
                <span className="control minimize" />
                <span className="control maximize" />
              </div>
              <div className="window-title">portfolio.js</div>
            </div>
            <div className="code-content">
              <motion.div 
                className="code-line"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.15 }}
              >
                <span className="keyword">const</span> developer = <span className="string">"Anjali Dhawade"</span>;
              </motion.div>
              <motion.div 
                className="code-line"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.95 }}
              >
                <span className="keyword">const</span> skills = [<span className="string">"C"</span>, <span className="string">"C++"</span>, <span className="string">"Java"</span>, <span className="string">"HTML"</span>, <span className="string">"CSS"</span>];
              </motion.div>
              <motion.div 
                className="code-line"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 }}
              >
                <span className="keyword">const</span> projects = [<span className="string">"Chalsmooth"</span>, <span className="string">"Big-O"</span>];
              </motion.div>
              <motion.div 
                className="code-line"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.25 }}
              >
                <span className="function">buildPortfolio</span>().<span className="method">launch</span>();
              </motion.div>
              <motion.div 
                className="code-line cursor-line"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4 }}
              >
                <span className="comment">// Ready to collaborate & innovate 🚀</span>
              </motion.div>
            </div>
          </motion.div>

          <motion.div 
            className="floating-cards"
            animate={floatingVariants}
          >
            <motion.div className="float-card" style={{ '--delay': '0s' }}>
              <FaCode size={28} color="var(--accent)" />
              <span>Problem Solving</span>
            </motion.div>
            <motion.div className="float-card" style={{ '--delay': '1s' }}>
              <FaRocket size={28} color="var(--accent)" />
              <span>Web Development</span>
            </motion.div>
            <motion.div className="float-card" style={{ '--delay': '2s' }}>
              <FaGithub size={28} color="var(--accent)" />
              <span>Open Source</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        className="scroll-indicator"
        animate={scrollVariants}
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <motion.div className="mouse">
          <motion.div className="wheel" animate={{ y: [0, 12, 0], opacity: [1, 0.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
        </motion.div>
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  );
}

export default Hero;