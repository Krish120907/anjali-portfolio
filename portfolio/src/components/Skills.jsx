import { motion } from 'framer-motion';
import { FaCode, FaGlobe, FaLightbulb, FaBrain, FaPuzzlePiece, FaTerminal } from 'react-icons/fa';

function Skills() {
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
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: FaCode,
      color: '#6366f1',
      skills: [
        { name: 'C', level: 85, icon: 'c' },
        { name: 'C++', level: 80, icon: 'cpp' },
        { name: 'Java', level: 75, icon: 'java' }
      ]
    },
    {
      title: 'Web Technologies',
      icon: FaGlobe,
      color: '#06b6d4',
      skills: [
        { name: 'HTML5', level: 90, icon: 'html' },
        { name: 'CSS3', level: 85, icon: 'css' },
        { name: 'JavaScript', level: 65, icon: 'js' }
      ]
    },
    {
      title: 'Core Interests',
      icon: FaLightbulb,
      color: '#f59e0b',
      skills: [
        { name: 'Software Development', level: 80, icon: 'dev' },
        { name: 'Web Development', level: 75, icon: 'web' },
        { name: 'Problem Solving', level: 85, icon: 'ps' }
      ]
    }
  ];

  const softSkills = [
    { name: 'Creative Thinking', icon: FaBrain, color: '#ec4899' },
    { name: 'Problem Solving', icon: FaPuzzlePiece, color: '#8b5cf6' },
    { name: 'Teamwork', icon: FaBrain, color: '#06b6d4' },
    { name: 'Adaptability', icon: FaLightbulb, color: '#f59e0b' },
    { name: 'Willingness to Learn', icon: FaTerminal, color: '#6366f1' }
  ];

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <motion.div 
          className="section-header"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.span className="section-tag" variants={itemVariants}>Skills</motion.span>
          <motion.h2 className="section-title" variants={itemVariants}>Technical Toolkit</motion.h2>
          <motion.p className="section-subtitle" variants={itemVariants}>
            Technologies and skills I work with to bring ideas to life
          </motion.p>
        </motion.div>

        <motion.div 
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              className="skill-category"
              variants={itemVariants}
              style={{ transitionDelay: `${catIndex * 0.1}s` }}
              whileHover={{ y: -8, boxShadow: 'var(--shadow-xl)' }}
            >
              <div className="category-header" style={{ '--cat-color': category.color }}>
                <div className="category-icon">
                  <category.icon size={28} color="white" />
                </div>
                <div className="category-info">
                  <h3>{category.title}</h3>
                  <span className="skill-count">{category.skills.length} Skills</span>
                </div>
              </div>

              <div className="skills-list">
                {category.skills.map((skill, sIndex) => (
                  <motion.div
                    key={skill.name}
                    className="skill-item"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: catIndex * 0.1 + sIndex * 0.1 + 0.3 }}
                  >
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-progress"
                        style={{ '--progress-color': category.color }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: catIndex * 0.1 + sIndex * 0.1 + 0.5, duration: 1, ease: 'easeOut' }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="soft-skills-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.h3 className="soft-skills-title" variants={itemVariants}>Soft Skills</motion.h3>
          <motion.div className="soft-skills-cloud">
            {softSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                className="soft-skill-bubble"
                style={{ '--bubble-color': skill.color }}
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: index * 0.1, type: 'spring', stiffness: 100 }}
                whileHover={{ scale: 1.1, y: -3, rotate: 5 }}
              >
                <skill.icon size={20} color="white" />
                <span>{skill.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div 
          className="learning-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div className="learning-card" whileHover={{ y: -5, boxShadow: 'var(--shadow-xl)' }}>
            <div className="learning-icon">
              <FaLightbulb size={32} color="var(--accent)" />
            </div>
            <h3>Currently Exploring</h3>
            <p>Expanding my horizons in modern web development and software engineering practices</p>
            <div className="learning-tags">
              <motion.span 
                className="learn-tag"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                whileHover={{ scale: 1.05 }}
              >
                React.js
              </motion.span>
              <motion.span 
                className="learn-tag"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.05 }}
              >
                Node.js
              </motion.span>
              <motion.span 
                className="learn-tag"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                whileHover={{ scale: 1.05 }}
              >
                Git & GitHub
              </motion.span>
              <motion.span 
                className="learn-tag"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.05 }}
              >
                Data Structures
              </motion.span>
              <motion.span 
                className="learn-tag"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.05 }}
              >
                Algorithms
              </motion.span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;