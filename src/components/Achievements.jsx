import { motion } from 'framer-motion';
import { FaTrophy, FaMedal, FaAward, FaCertificate, FaStar, FaCode, FaUsers, FaLightbulb } from 'react-icons/fa';

function Achievements() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  const achievements = [
    {
      id: 1,
      title: 'Avishkar Competition - Zonal Selection',
      description: 'Project "Chalsmooth" (Pothole Tracking & Mapping System) selected for the zonal level of the prestigious Avishkar competition.',
      icon: FaTrophy,
      color: '#f59e0b',
      date: '2024',
      category: 'Competition',
      highlight: true
    },
    {
      id: 2,
      title: 'Hackathon Participation',
      description: 'Actively participated in multiple small-scale hackathons and technical competitions, building innovative solutions under time constraints.',
      icon: FaCode,
      color: '#6366f1',
      date: '2023-2024',
      category: 'Hackathon',
      highlight: false
    },
    {
      id: 3,
      title: 'Technical Activities & Events',
      description: 'Regular participant in college-level technical events, workshops, and coding competitions.',
      icon: FaLightbulb,
      color: '#8b5cf6',
      date: 'Ongoing',
      category: 'Activities',
      highlight: false
    },
    {
      id: 4,
      title: 'Academic Excellence - 10th Grade',
      description: 'Achieved 90th percentile in Secondary Education (10th) board examinations from Sinhgad Spring Dale School.',
      icon: FaMedal,
      color: '#06b6d4',
      date: '2022',
      category: 'Academic',
      highlight: false
    },
    {
      id: 5,
      title: 'Higher Secondary Education',
      description: 'Completed 12th grade with 75% from Dayanand Anglo-Vedic School, Science stream.',
      icon: FaCertificate,
      color: '#ec4899',
      date: '2024',
      category: 'Academic',
      highlight: false
    },
    {
      id: 6,
      title: 'First-Year Internship Completion',
      description: 'Successfully completed internal internship developing "Big-O" - a college-level coding platform.',
      icon: FaAward,
      color: '#10b981',
      date: '2023',
      category: 'Internship',
      highlight: false
    }
  ];

  const stats = [
    { value: '1', label: 'Zonal Selection', icon: FaTrophy, color: '#f59e0b' },
    { value: '2', label: 'Major Projects', icon: FaCode, color: '#6366f1' },
    { value: '3+', label: 'Hackathons', icon: FaLightbulb, color: '#8b5cf6' },
    { value: '90th', label: 'Percentile (10th)', icon: FaMedal, color: '#06b6d4' }
  ];

  return (
    <section id="achievements" className="section achievements">
      <div className="container">
        <motion.div 
          className="section-header"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.span className="section-tag" variants={itemVariants}>Achievements</motion.span>
          <motion.h2 className="section-title" variants={itemVariants}>Milestones & Recognition</motion.h2>
          <motion.p className="section-subtitle" variants={itemVariants}>
            Celebrating the journey of growth, learning, and achievement
          </motion.p>
        </motion.div>

        <motion.div 
          className="achievements-stats"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="stat-card"
              variants={itemVariants}
              style={{ transitionDelay: `${index * 0.1}s`, '--stat-color': stat.color }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="stat-icon">
                <stat.icon size={28} color="white" />
              </div>
              <motion.div 
                className="stat-value"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 + 0.2, type: 'spring', stiffness: 100 }}
              >
                {stat.value}
              </motion.div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="achievements-timeline"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div className="timeline-track" />
          
          {achievements.map((achievement, index) => (
            <motion.article
              key={achievement.id}
              className={`achievement-card ${achievement.highlight ? 'highlighted' : ''}`}
              variants={itemVariants}
              style={{ 
                transitionDelay: `${index * 0.1}s`,
                '--achievement-color': achievement.color
              }}
              whileHover={{ x: achievement.highlight ? 0 : 8 }}
            >
              <motion.div 
                className="timeline-dot"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.3, type: 'spring', stiffness: 200 }}
                style={{ background: achievement.color }}
              >
                <achievement.icon size={16} color="white" />
              </motion.div>

              <div className="achievement-content">
                <div className="achievement-header">
                  <span className="achievement-date">{achievement.date}</span>
                  <span 
                    className="achievement-category"
                    style={{ background: achievement.color }}
                  >
                    {achievement.category}
                  </span>
                </div>

                <motion.h3 
                  className="achievement-title"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  {achievement.title}
                </motion.h3>

                <motion.p 
                  className="achievement-description"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {achievement.description}
                </motion.p>

                {achievement.highlight && (
                  <motion.div 
                    className="highlight-badge"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <FaStar size={14} /> Major Achievement
                  </motion.div>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div 
          className="achievements-summary"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div className="summary-card" whileHover={{ y: -5, boxShadow: 'var(--shadow-xl)' }}>
            <h3>What Drives Me</h3>
            <div className="drive-items">
              <motion.div 
                className="drive-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <FaLightbulb size={20} color="var(--accent)" />
                <span>Continuous Learning & Growth</span>
              </motion.div>
              <motion.div 
                className="drive-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <FaUsers size={20} color="var(--accent)" />
                <span>Collaborative Problem Solving</span>
              </motion.div>
              <motion.div 
                className="drive-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <FaTrophy size={20} color="var(--accent)" />
                <span>Building Impactful Solutions</span>
              </motion.div>
              <motion.div 
                className="drive-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <FaCode size={20} color="var(--accent)" />
                <span>Clean, Efficient Code</span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Achievements;