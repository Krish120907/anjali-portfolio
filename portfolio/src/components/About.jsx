import { motion } from 'framer-motion';
import { FaUser, FaGraduationCap, FaHeart, FaBrain, FaUsers, FaSeedling } from 'react-icons/fa';

function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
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

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  const softSkills = [
    { icon: FaBrain, title: 'Creative Thinking', desc: 'Approaching problems with innovative perspectives and out-of-the-box solutions' },
    { icon: FaBrain, title: 'Problem Solving', desc: 'Breaking down complex challenges into manageable, solvable components' },
    { icon: FaUsers, title: 'Teamwork', desc: 'Collaborating effectively in diverse teams to achieve shared goals' },
    { icon: FaSeedling, title: 'Adaptability', desc: 'Quickly learning new technologies and adapting to changing requirements' },
    { icon: FaHeart, title: 'Willingness to Learn', desc: 'Continuous growth mindset with eagerness to expand technical knowledge' },
  ];

  const interests = [
    { icon: FaHeart, label: 'Painting & Drawing' },
    { icon: FaSeedling, label: 'Exploring New Technologies' },
    { icon: FaBrain, label: 'Problem Solving' },
  ];

  return (
    <section id="about" className="section about">
      <div className="container">
        <motion.div 
          className="section-header"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.span className="section-tag" variants={itemVariants}>About Me</motion.span>
          <motion.h2 className="section-title" variants={itemVariants}>Get to Know Me</motion.h2>
          <motion.p className="section-subtitle" variants={itemVariants}>
            A passionate second-year Computer Engineering student building the future through code
          </motion.p>
        </motion.div>

        <motion.div 
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div className="about-main" variants={itemVariants}>
            <motion.div className="about-text">
              <h3>Hello! I'm Anjali</h3>
              <p>
                A motivated second-year Computer Engineering student at Zeal College of Engineering 
                and Research, Pune. My journey in technology began with a curiosity about how things 
                work and has evolved into a passion for building impactful software solutions.
              </p>
              <p>
                I've actively participated in hackathons and technical competitions, with my project 
                <strong>Chalsmooth</strong> (a pothole tracking and mapping system) being selected for 
                the zonal level of the prestigious Avishkar competition. This experience reinforced my 
                belief in using technology to solve real-world problems.
              </p>
              <p>
                Currently exploring web development, software development, and problem-solving. 
                I'm eager to collaborate on meaningful projects and contribute to the tech community.
              </p>
            </motion.div>

            <motion.div className="about-highlights" variants={itemVariants}>
              <motion.div 
                className="highlight-card"
                whileHover={{ y: -5, boxShadow: 'var(--shadow-xl)' }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="highlight-icon">
                  <FaGraduationCap size={24} />
                </div>
                <div className="highlight-info">
                  <span className="highlight-value">2nd Year</span>
                  <span className="highlight-label">B.Tech Computer Engineering</span>
                </div>
              </motion.div>
              <motion.div 
                className="highlight-card"
                whileHover={{ y: -5, boxShadow: 'var(--shadow-xl)' }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="highlight-icon">
                  <FaUser size={24} />
                </div>
                <div className="highlight-info">
                  <span className="highlight-value">Pune, MH</span>
                  <span className="highlight-label">Based in Maharashtra</span>
                </div>
              </motion.div>
              <motion.div 
                className="highlight-card"
                whileHover={{ y: -5, boxShadow: 'var(--shadow-xl)' }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="highlight-icon">
                  <FaHeart size={24} />
                </div>
                <div className="highlight-info">
                  <span className="highlight-value">2028</span>
                  <span className="highlight-label">Expected Graduation</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div className="about-skills-section" variants={itemVariants}>
            <h3>Soft Skills & Interests</h3>
            
            <motion.div className="soft-skills-grid">
              {softSkills.map((skill, index) => (
                <motion.div
                  key={skill.title}
                  className="soft-skill-card"
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  style={{ transitionDelay: `${index * 0.1}s` }}
                  whileHover={{ y: -4, boxShadow: 'var(--shadow-lg)' }}
                >
                  <div className="skill-icon">
                    <skill.icon size={28} color="var(--accent)" />
                  </div>
                  <h4>{skill.title}</h4>
                  <p>{skill.desc}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div className="interests-section">
              <h4>Interests</h4>
              <motion.div className="interests-tags">
                {interests.map((interest, index) => (
                  <motion.span
                    key={interest.label}
                    className="interest-tag"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <interest.icon size={16} /> {interest.label}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;