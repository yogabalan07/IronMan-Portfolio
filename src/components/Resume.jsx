import React from 'react'
import { motion, useInView } from 'framer-motion'
import './Resume.css'
import WebGLBackground from './WebGLBackground'

const Resume = () => {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const education = [
    {
      year: '2024 - Present',
      degree: 'Bachelor of Engineering (B.E.) in Computer Science',
      institution: 'KSR College of Engineering, Tiruchengode',
      description: 'CGPA: 7.79 / 10.0',
      achievements: 'First Place in intra-collegiate "Ship Up" Hackathon'
    },
    {
      year: '2024',
      degree: 'Higher Secondary',
      institution: 'Sowdambikaa Matric Boys Hr. Sec. School, Thuraiyur',
      description: 'Percentage: 79 / 100'
    }
  ]

  const skills = [
    'C, C++, Python',
    'ESP32, Arduino Uno/Nano, Raspberry Pi 3',
    'Image Processing, Sensor Interfacing, PID, IoT Systems',
    'Git/GitHub, VS Code, Arduino IDE, ESP-IDF',
    'Linux: Raspberry Pi Terminal commands, File Handling, Package Management'
  ]

  const awards = [
    '🏆 First Place - intra-collegiate "Ship Up" Hackathon (29/04/2025)',
    '🎯 Best IoT Project - Smart Voter Verification System',
    '📜 Certified in Embedded Systems Programming'
  ]

  return (
    <section id="resume" className="resume-section" ref={ref}>
      <WebGLBackground />
      <div className="resume-container">
        <motion.div 
          className="resume-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Education & Certifications</h2>
          <div className="title-line"></div>
        </motion.div>

        <div className="resume-grid">
          <motion.div 
            className="resume-column glass-card"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="column-title">🎓 Education</h3>
            {education.map((edu, index) => (
              <motion.div 
                key={index}
                className="resume-item"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              >
                <div className="item-year">{edu.year}</div>
                <div className="item-content">
                  <h4>{edu.degree}</h4>
                  <h5 className="college-name">{edu.institution}</h5>
                  <p>{edu.description}</p>
                  {edu.achievements && <p className="highlight-text">{edu.achievements}</p>}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className="resume-column glass-card"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="column-title">⚡ Technical Skills</h3>
            <div className="skills-tags-container">
              {skills.map((skill, index) => (
                <motion.div 
                  key={index}
                  className="skill-tag"
                  initial={{ opacity: 0, x: 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                >
                  {skill}
                </motion.div>
              ))}
            </div>

            <h3 className="column-title" style={{ marginTop: '40px' }}>🏅 Achievements</h3>
            {awards.map((award, index) => (
              <motion.div 
                key={index}
                className="award-item"
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
              >
                {award}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Resume
