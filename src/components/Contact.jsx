import React, { useState } from 'react'
import { motion, useInView } from 'framer-motion'
import './Contact.css'
import WebGLBackground from './WebGLBackground'

const Contact = () => {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', message: '' })
  }

  const contactInfo = [
    { icon: '📧', label: 'Email', value: 'yogabalan2007yoga@gmail.com', link: 'mailto:yogabalan2007yoga@gmail.com' },
    { icon: '📱', label: 'Phone', value: '9384389589', link: 'tel:+919384389589' },
    { icon: '📍', label: 'Location', value: 'Thuraiyur, Tamil Nadu, India', link: null },
    { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/yogabalan-b-r', link: 'https://linkedin.com/in/yogabalan-b-r-400a483a9' },
    { icon: '🐙', label: 'GitHub', value: 'github.com/yogabalan07', link: 'https://github.com/yogabalan07' }
  ]

  return (
    <section id="contact" className="contact-section" ref={ref}>
      <WebGLBackground />
      <div className="contact-container">
        <motion.div 
          className="contact-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Get In Touch</h2>
          <div className="title-line"></div>
          <p className="contact-subtitle">Let's collaborate on IoT and Embedded Systems projects</p>
        </motion.div>

        <div className="contact-grid">
          <motion.div 
            className="contact-info glass-card"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3>Contact Information</h3>
            <p>I'm always interested in hearing about internship opportunities, collaborative projects, and innovative IoT solutions.</p>
            
            <div className="info-list">
              {contactInfo.map((info, index) => (
                <motion.div 
                  key={index}
                  className="contact-info-item"
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                >
                  <div className="info-icon">{info.icon}</div>
                  <div className="info-details">
                    <h4>{info.label}</h4>
                    {info.link ? (
                      <a href={info.link} target="_blank" rel="noopener noreferrer">{info.value}</a>
                    ) : (
                      <span>{info.value}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="social-links">
              <motion.a href="https://github.com/yogabalan07" target="_blank" whileHover={{ scale: 1.1, y: -3 }}>🐙 GitHub</motion.a>
              <motion.a href="https://linkedin.com/in/yogabalan-b-r-400a483a9" target="_blank" whileHover={{ scale: 1.1, y: -3 }}>💼 LinkedIn</motion.a>
              <motion.a href="mailto:yogabalan2007yoga@gmail.com" whileHover={{ scale: 1.1, y: -3 }}>📧 Email</motion.a>
            </div>
          </motion.div>

          <motion.div 
            className="contact-form glass-card"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3>Send a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input 
                  type="text" 
                  name="name"
                  placeholder="Your Name" 
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <input 
                  type="email" 
                  name="email"
                  placeholder="Your Email" 
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <textarea 
                  name="message"
                  placeholder="Your Message - I'm interested in collaboration/internship/project discussion..." 
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <motion.button 
                type="submit"
                className="neon-btn submit-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Send Message ⚡
              </motion.button>
              {submitted && (
                <motion.div 
                  className="success-message"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  ✓ Message sent successfully! I'll get back to you soon.
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
