import { motion } from 'framer-motion';
import { FaGithub, FaEnvelope, FaLinkedin, FaHeart, FaCode, FaRocket, FaMapMarkerAlt } from 'react-icons/fa';

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  const currentYear = CURRENT_YEAR;

  return (
    <footer className="footer" role="contentinfo">
      <motion.div 
        className="container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
      >
        <motion.div className="footer-main" variants={itemVariants}>
          <motion.div className="footer-brand" variants={itemVariants}>
            <div className="footer-logo">
              <span className="logo-text">AD</span>
              <span className="logo-name">Anjali Dhawade</span>
            </div>
            <p className="footer-tagline">
              B.Tech Computer Engineering Student | Building the future through code
            </p>
            <motion.div className="footer-social" variants={itemVariants}>
              <motion.a
                href="https://github.com/anjali-d12"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                whileHover={{ scale: 1.15, y: -3, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                aria-label="GitHub"
              >
                <FaGithub size={20} />
              </motion.a>
              <motion.a
                href="mailto:dhawadeanjali59@gmail.com"
                className="social-link"
                whileHover={{ scale: 1.15, y: -3, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Email"
              >
                <FaEnvelope size={20} />
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                whileHover={{ scale: 1.15, y: -3, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                aria-label="LinkedIn"
              >
                <FaLinkedin size={20} />
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div className="footer-links" variants={itemVariants}>
            <div className="footer-column">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#about">About Me</a></li>
                <li><a href="#education">Education</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#achievements">Achievements</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Connect</h4>
              <ul>
                <li><a href="mailto:dhawadeanjali59@gmail.com">Email Me</a></li>
                <li><a href="https://github.com/anjali-d12" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                <li><a href="tel:+917498060704">Call Me</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Tech Stack</h4>
              <ul>
                <li>C / C++ / Java</li>
                <li>HTML / CSS</li>
                <li>Problem Solving</li>
                <li>Web Development</li>
              </ul>
            </div>
          </motion.div>
        </motion.div>

        <motion.div className="footer-divider" variants={itemVariants} />

        <motion.div className="footer-bottom" variants={itemVariants}>
          <motion.p className="copyright">
            © {currentYear} Anjali Dhawade. Built with 
            <FaHeart size={14} color="#ef4444" aria-hidden="true" />
            <FaCode size={14} color="var(--accent)" aria-hidden="true" />
            <FaRocket size={14} color="#f59e0b" aria-hidden="true" />
            {' '}using React & Framer Motion
          </motion.p>
          
          <motion.div className="footer-credits">
            <p>Designed & Developed by Anjali Dhawade</p>
            <p className="location">
              <FaMapMarkerAlt size={12} /> Pune, Maharashtra, India
            </p>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div className="scroll-top" 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
      >
        <FaRocket size={20} />
      </motion.div>
    </footer>
  );
}

export default Footer;