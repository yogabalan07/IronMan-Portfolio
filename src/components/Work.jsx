import React from 'react'
import { motion, useInView } from 'framer-motion'
import './Work.css'
import WebGLBackground from './WebGLBackground'

const Work = () => {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const projects = [
    {
      title: 'Smart Voter Verification Device',
      category: 'IoT & Biometric Systems',
      description: 'Secure Raspberry Pi-based system using Aadhaar, Voter ID, fingerprint, and face recognition. Prevents duplicate voting and enhances election transparency.',
      tech: ['Raspberry Pi', 'Python', 'OpenCV', 'SQLite', 'GPIO', 'Embedded Linux'],
      icon: '🗳️',
      color: '#00E5FF'
    },
    {
      title: 'Wireless Storage Device (NAS)',
      category: 'Network Storage Solutions',
      description: 'Raspberry Pi-based NAS for secure file storage, access, and transfer over local Wi-Fi network with user authentication.',
      tech: ['Raspberry Pi 3', 'Samba', 'FTP', 'Linux', 'Wi-Fi Networking'],
      icon: '💾',
      color: '#00E5FF'
    },
    {
      title: 'Election Commission Registration Portal',
      category: 'Full Stack Web Application',
      description: 'Integrated registration portal for secure voter registration using biometric authentication. Real-time dashboard with search and filtering.',
      tech: ['Python', 'Flask/Django', 'JavaScript', 'SQLite', 'REST APIs', 'HTML/CSS'],
      icon: '🌐',
      color: '#00E5FF'
    }
  ]

  return (
    <section id="work" className="work-section" ref={ref}>
      <WebGLBackground />
      <div className="work-container">
        <motion.div 
          className="work-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">My Projects</h2>
          <div className="title-line"></div>
          <p className="work-subtitle">Real-world IoT & Embedded Systems Solutions</p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div 
              key={project.title}
              className="project-card glass-card"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
            >
              <div className="project-icon" style={{ background: project.color }}>
                <span>{project.icon}</span>
              </div>
              <h3 className="project-title">{project.title}</h3>
              <span className="project-category">{project.category}</span>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.tech.map(tech => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
              <motion.button 
                className="project-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Project →
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Work
