import React from 'react'
import { motion, useInView } from 'framer-motion'
import './About.css'
import WebGLBackground from './WebGLBackground'

const About = () => {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const skills = [
    { name: 'C Programming', level: 85, icon: '?' },
    { name: 'C++', level: 80, icon: '??' },
    { name: 'Python', level: 85, icon: '??' },
    { name: 'IoT Systems', level: 88, icon: '??' },
    { name: 'Embedded Systems', level: 85, icon: '??' },
    { name: 'Raspberry Pi', level: 82, icon: '??' },
    { name: 'Arduino', level: 90, icon: '??' },
    { name: 'Image Processing', level: 75, icon: '???' }
  ]

  return (
    <section id="about" className="about-section" ref={ref}>
      <WebGLBackground />
      <div className="about-container">
        <motion.div 
          className="about-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">About Me</h2>
          <div className="title-line"></div>
        </motion.div>

        <div className="about-content">
          <motion.div 
            className="about-text glass-card"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="about-heading">Hi, I'm <span className="highlight">YOGABALAN B R</span></h3>
            <p>
              A passionate Computer Science Engineering student with a strong interest in 
              <span className="highlight"> IoT and Embedded Systems</span>. I love building 
              real-world projects that solve practical problems and make a difference.
            </p>
            <p>
              Currently pursuing my B.E. in Computer Science at KSR College of Engineering, 
              I specialize in developing innovative solutions using microcontrollers, sensors, 
              and embedded Linux systems.
            </p>
            
            <div className="personal-info">
              <div className="info-item">
                <span className="info-label">?? Education:</span>
                <span>B.E. Computer Science</span>
              </div>
              <div className="info-item">
                <span className="info-label">?? Email:</span>
                <span>yogabalan2007yoga@gmail.com</span>
              </div>
              <div className="info-item">
                <span className="info-label">?? Location:</span>
                <span>Thuraiyur, India</span>
              </div>
              <div className="info-item">
                <span className="info-label">?? Phone:</span>
                <span>9384389589</span>
              </div>
              <div className="info-item">
                <span className="info-label">?? CGPA:</span>
                <span>7.79 / 10.0</span>
              </div>
              <div className="info-item">
                <span className="info-label">?? Hackathon:</span>
                <span>1st Place - Ship Up</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="skills-section glass-card"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="skills-title">Technical Arsenal</h3>
            {skills.map((skill, index) => (
              <motion.div 
                key={skill.name}
                className="skill-item"
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
              >
                <div className="skill-header">
                  <span className="skill-icon">{skill.icon}</span>
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percent">{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <motion.div 
                    className="skill-progress"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
