import { motion } from 'framer-motion';
import { FaCode, FaGlobe, FaTrophy, FaMapMarkerAlt, FaServer, FaDatabase, FaUsers, FaRocket } from 'react-icons/fa';

function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  const projects = [
    {
      id: 1,
      title: 'Chalsmooth',
      subtitle: 'Pothole Tracking & Mapping System',
      description: 'Developed as a mini project for the Avishkar competition, focused on identifying and tracking potholes to support road-safety awareness. The project was selected for the zonal level of the competition.',
      fullDescription: 'Chalsmooth is an innovative solution addressing road safety by leveraging technology to detect, track, and map potholes in real-time. The system combines computer vision techniques with geolocation data to create a comprehensive pothole database accessible to both citizens and municipal authorities.',
      techStack: ['C++', 'Python', 'OpenCV', 'GPS/Geolocation', 'Data Visualization'],
      features: [
        'Real-time pothole detection using computer vision',
        'GPS-based location mapping and tracking',
        'Citizen reporting interface for crowdsourced data',
        'Municipal dashboard for priority-based repair scheduling',
        'Analytics and heatmaps for road condition assessment',
        'Selected for Avishkar Zonal Level Competition'
      ],
      icon: FaMapMarkerAlt,
      color: '#ef4444',
      badge: 'Avishkar Zonal Selection',
      badgeColor: '#fef2f2',
      badgeTextColor: '#ef4444',
      github: 'https://github.com/anjali-d12',
      demo: null,
      status: 'Completed'
    },
    {
      id: 2,
      title: 'Big-O',
      subtitle: 'College-Level Coding Platform',
      description: 'Developed during a first-year internal internship. A college-level coding platform inspired by websites such as LeetCode and Codeforces, intended for use by students within the college.',
      fullDescription: 'Big-O is a competitive programming platform designed specifically for college students to practice coding problems, participate in contests, and improve their algorithmic thinking. The platform mimics industry-standard coding platforms with a simplified interface tailored for academic use.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express', 'MongoDB'],
      features: [
        'Problem library with categorized difficulty levels',
        'Real-time code compilation and execution',
        'Contest system with live leaderboards',
        'User profiles with progress tracking',
        'Discussion forums for problem solutions',
        'Admin panel for content management'
      ],
      icon: FaCode,
      color: '#6366f1',
      badge: 'First-Year Internship Project',
      badgeColor: '#eef2ff',
      badgeTextColor: '#6366f1',
      github: 'https://github.com/anjali-d12',
      demo: null,
      status: 'Completed'
    }
  ];

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <motion.div 
          className="section-header"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.span className="section-tag" variants={{...itemVariants, hidden: {opacity: 0}, visible: {opacity: 1}}}>Projects</motion.span>
          <motion.h2 className="section-title" variants={itemVariants}>Featured Work</motion.h2>
          <motion.p className="section-subtitle" variants={itemVariants}>
            Real-world solutions built with passion and purpose
          </motion.p>
        </motion.div>

        <motion.div 
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className="project-card"
              variants={itemVariants}
              style={{ '--project-color': project.color }}
              whileHover={{ y: -10, boxShadow: 'var(--shadow-xl)' }}
            >
              <div className="project-image">
                <div 
                  className="project-icon-bg"
                  style={{ background: project.color }}
                >
                  <project.icon size={36} color="white" />
                </div>
                <motion.div 
                  className="project-badge"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  style={{ 
                    background: project.badgeColor, 
                    color: project.badgeTextColor 
                  }}
                >
                  {project.badge}
                </motion.div>
                <div className="project-status" style={{ background: project.color }}>
                  {project.status}
                </div>
              </div>

              <div className="project-content">
                <div className="project-header">
                  <motion.h3 
                    className="project-title"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    {project.title}
                  </motion.h3>
                  <motion.p 
                    className="project-subtitle"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    {project.subtitle}
                  </motion.p>
                </div>

                <motion.p 
                  className="project-description"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {project.description}
                </motion.p>

                <motion.div 
                  className="tech-stack"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  {project.techStack.map((tech, tIndex) => (
                    <motion.span
                      key={tech}
                      className="tech-tag"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + tIndex * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                      style={{ borderColor: project.color }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>

                <motion.div 
                  className="project-features"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <h4>Key Features</h4>
                  <ul>
                    {project.features.slice(0, 4).map((feature, fIndex) => (
                      <motion.li
                        key={feature}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + fIndex * 0.08 }}
                      >
                        <span className="feature-bullet" style={{ background: project.color }} />
                        {feature}
                      </motion.li>
                    ))}
                    {project.features.length > 4 && (
                      <motion.li
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 }}
                        className="more-features"
                      >
                        +{project.features.length - 4} more features
                      </motion.li>
                    )}
                  </ul>
                </motion.div>

                <motion.div 
                  className="project-links"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link github"
                    whileHover={{ scale: 1.05, x: 3 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ borderColor: project.color, color: project.color }}
                  >
                    <FaGithub size={16} /> View Code
                  </motion.a>
                  {project.demo && (
                    <motion.a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link demo"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      style={{ background: project.color }}
                    >
                      <FaRocket size={16} /> Live Demo
                    </motion.a>
                  )}
                </motion.div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div 
          className="projects-cta"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div className="cta-card" whileHover={{ y: -5, boxShadow: 'var(--shadow-xl)' }}>
            <FaRocket size={32} color="var(--accent)" />
            <h3>Want to Collaborate?</h3>
            <p>I'm always open to interesting projects and collaboration opportunities. Let's build something amazing together!</p>
            <motion.a 
              href="#contact" 
              className="btn btn-primary"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Get In Touch
              <FaRocket size={16} />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;