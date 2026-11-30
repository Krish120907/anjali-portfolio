import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPhone, FaPaperPlane, FaCheckCircle, FaUser } from 'react-icons/fa';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('idle');
  const [errors, setErrors] = useState({});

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

  const contactInfo = [
    {
      icon: FaEnvelope,
      title: 'Email',
      value: 'dhawadeanjali59@gmail.com',
      href: 'mailto:dhawadeanjali59@gmail.com',
      color: '#ec4899'
    },
    {
      icon: FaGithub,
      title: 'GitHub',
      value: 'github.com/anjali-d12',
      href: 'https://github.com/anjali-d12',
      color: '#6366f1',
      external: true
    },
    {
      icon: FaLinkedin,
      title: 'LinkedIn',
      value: 'linkedin.com/in/anjali-dhawade',
      href: 'https://linkedin.com',
      color: '#0a66c2',
      external: true
    },
    {
      icon: FaPhone,
      title: 'Phone',
      value: '+91 74980 60704',
      href: 'tel:+917498060704',
      color: '#10b981'
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Location',
      value: 'Pune, Maharashtra, India',
      href: null,
      color: '#f59e0b'
    }
  ];

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    else if (formData.message.trim().length < 10) newErrors.message = 'Message must be at least 10 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setStatus('submitting');
    
    // Simulate form submission (replace with actual API call)
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setStatus('success');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus('idle'), 3000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <motion.div 
          className="section-header"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.span className="section-tag" variants={itemVariants}>Contact</motion.span>
          <motion.h2 className="section-title" variants={itemVariants}>Let's Connect</motion.h2>
          <motion.p className="section-subtitle" variants={itemVariants}>
            Have a project in mind or just want to say hi? I'd love to hear from you!
          </motion.p>
        </motion.div>

        <motion.div 
          className="contact-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div className="contact-info" variants={itemVariants}>
            <motion.h3 
              className="info-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Get In Touch
            </motion.h3>
            <motion.p 
              className="info-text"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. 
              Feel free to reach out through any of the channels below.
            </motion.p>

            <motion.div 
              className="contact-methods"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.title}
                  href={item.href}
                  target={item.external ? '_blank' : '_self'}
                  rel={item.external ? 'noopener noreferrer' : ''}
                  className="contact-method"
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  style={{ 
                    transitionDelay: `${index * 0.1}s`,
                    '--method-color': item.color
                  }}
                >
                  <div className="method-icon">
                    <item.icon size={20} color="white" />
                  </div>
                  <div className="method-details">
                    <span className="method-title">{item.title}</span>
                    <span className="method-value">{item.value}</span>
                  </div>
                  <motion.div 
                    className="method-arrow"
                    whileHover={{ x: 3 }}
                  >
                    {item.external ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    )}
                  </motion.div>
                </motion.a>
              ))}
            </motion.div>

            <motion.div 
              className="social-links"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <motion.a
                href="https://github.com/anjali-d12"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn large"
                whileHover={{ scale: 1.1, y: -3, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaGithub size={24} />
              </motion.a>
              <motion.a
                href="mailto:dhawadeanjali59@gmail.com"
                className="social-btn large"
                whileHover={{ scale: 1.1, y: -3, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaEnvelope size={24} />
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn large"
                whileHover={{ scale: 1.1, y: -3, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaLinkedin size={24} />
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div className="contact-form-wrapper" variants={itemVariants}>
            <motion.div 
              className="contact-form-card"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3>Send a Message</h3>
              
              {status === 'success' && (
                <motion.div 
                  className="success-message"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <div className="success-icon">
                    <FaCheckCircle size={32} color="#10b981" />
                  </div>
                  <h4>Message Sent Successfully!</h4>
                  <p>Thanks for reaching out. I'll get back to you soon.</p>
                  <motion.button
                    className="btn btn-secondary"
                    onClick={() => setStatus('idle')}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Send Another Message
                  </motion.button>
                </motion.div>
              )}

              {status !== 'success' && (
                <form onSubmit={handleSubmit} className="contact-form" noValidate>
                  <div className="form-row">
                    <motion.div 
                      className={`form-group ${errors.name ? 'has-error' : ''}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <label htmlFor="name">Name</label>
                      <div className="input-wrapper">
                        <FaUser size={18} className="input-icon" />
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your Name"
                          disabled={status === 'submitting'}
                          aria-invalid={errors.name ? 'true' : 'false'}
                        />
                      </div>
                      {errors.name && <span className="error-text">{errors.name}</span>}
                    </motion.div>

                    <motion.div 
                      className={`form-group ${errors.email ? 'has-error' : ''}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 }}
                    >
                      <label htmlFor="email">Email</label>
                      <div className="input-wrapper">
                        <FaEnvelope size={18} className="input-icon" />
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          disabled={status === 'submitting'}
                          aria-invalid={errors.email ? 'true' : 'false'}
                        />
                      </div>
                      {errors.email && <span className="error-text">{errors.email}</span>}
                    </motion.div>
                  </div>

                  <motion.div 
                    className={`form-group ${errors.subject ? 'has-error' : ''}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <label htmlFor="subject">Subject</label>
                    <div className="input-wrapper">
                      <FaPaperPlane size={18} className="input-icon" />
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="What's this about?"
                        disabled={status === 'submitting'}
                        aria-invalid={errors.subject ? 'true' : 'false'}
                      />
                    </div>
                    {errors.subject && <span className="error-text">{errors.subject}</span>}
                  </motion.div>

                  <motion.div 
                    className={`form-group ${errors.message ? 'has-error' : ''}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                  >
                    <label htmlFor="message">Message</label>
                    <div className="textarea-wrapper">
                      <FaPaperPlane size={18} className="input-icon" />
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project, idea, or just say hi..."
                        rows={5}
                        disabled={status === 'submitting'}
                        aria-invalid={errors.message ? 'true' : 'false'}
                      />
                    </div>
                    {errors.message && <span className="error-text">{errors.message}</span>}
                  </motion.div>

                  <motion.button
                    type="submit"
                    className="btn btn-primary submit-btn"
                    disabled={status === 'submitting'}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    {status === 'submitting' ? (
                      <>
                        <motion.div className="spinner" animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <FaPaperPlane size={18} />
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;