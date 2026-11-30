import { motion } from 'framer-motion';
import { FaUniversity, FaSchool, FaAward, FaMapMarkerAlt } from 'react-icons/fa';

function Education() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  const timelineVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: 'auto',
      transition: { duration: 0.5 }
    }
  };

  const education = [
    {
      period: '2026 - 2028',
      degree: 'B.Tech – Computer Engineering',
      institution: 'Zeal College of Engineering and Research, Narhe, Pune',
      status: 'Second Year (Expected Graduation: 2028)',
      icon: FaUniversity,
      color: '#6366f1',
      details: [
        'Currently pursuing second year of Computer Engineering',
        'Active participant in hackathons and technical competitions',
        'Project "Chalsmooth" selected for Avishkar zonal level',
        'Focus: Software Development, Web Development, Problem Solving'
      ]
    },
    {
      period: '2024 - 2026',
      degree: 'Higher Secondary Education (12th)',
      institution: 'Dayanand Anglo-Vedic School',
      status: '75%',
      icon: FaSchool,
      color: '#8b5cf6',
      details: [
        'Completed 12th grade with 75% aggregate',
        'Science stream with focus on Mathematics and Computer Science',
        'Developed interest in programming and technology',
        'Participated in various school-level technical events'
      ]
    },
    {
      period: '2022 - 2024',
      degree: 'Secondary Education (10th)',
      institution: 'Sinhgad Spring Dale School',
      status: '90th Percentile',
      icon: FaAward,
      color: '#06b6d4',
      details: [
        'Achieved 90th percentile in 10th board examinations',
        'Strong foundation in Mathematics and Science',
        'Early exposure to computer basics and logic building',
        'Active in extracurricular activities and competitions'
      ]
    }
  ];

  return (
    <section id="education" className="section education">
      <div className="container">
        <motion.div 
          className="section-header"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.span className="section-tag" variants={itemVariants}>Education</motion.span>
          <motion.h2 className="section-title" variants={itemVariants}>Academic Journey</motion.h2>
          <motion.p className="section-subtitle" variants={itemVariants}>
            Building a strong foundation in computer science and engineering
          </motion.p>
        </motion.div>

        <motion.div 
          className="education-timeline"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div className="timeline-line" variants={timelineVariants} />
          
          {education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              className="education-card"
              variants={itemVariants}
              style={{ 
                '--card-color': edu.color,
                transitionDelay: `${index * 0.15}s`
              }}
              whileHover={{ x: 8 }}
            >
              <motion.div 
                className="timeline-marker"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.15 + 0.3, type: 'spring', stiffness: 200 }}
              >
                <edu.icon size={20} color="white" />
              </motion.div>

              <motion.div className="card-content">
                <div className="card-header">
                  <span className="period">{edu.period}</span>
                  <motion.span 
                    className="status-badge"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.15 + 0.4 }}
                  >
                    {edu.status}
                  </motion.span>
                </div>

                <h3 className="degree">{edu.degree}</h3>
                <p className="institution">
                  <FaMapMarkerAlt size={14} /> {edu.institution}
                </p>

                <motion.ul className="details">
                  {edu.details.map((detail, dIndex) => (
                    <motion.li
                      key={detail}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.15 + dIndex * 0.08 + 0.5 }}
                    >
                      <span className="bullet" style={{ background: edu.color }} />
                      {detail}
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="education-summary"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div 
            className="summary-card"
            whileHover={{ y: -5, boxShadow: 'var(--shadow-xl)' }}
          >
            <h3>Academic Highlights</h3>
            <div className="summary-stats">
              <div className="summary-stat">
                <span className="stat-value">90th</span>
                <span className="stat-label">Percentile (10th)</span>
              </div>
              <div className="summary-stat">
                <span className="stat-value">75%</span>
                <span className="stat-label">12th Grade</span>
              </div>
              <div className="summary-stat">
                <span className="stat-value">2028</span>
                <span className="stat-label">Graduation Year</span>
              </div>
              <div className="summary-stat">
                <span className="stat-value">1</span>
                <span className="stat-label">Zonal Selection</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Education;