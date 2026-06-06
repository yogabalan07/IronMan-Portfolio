import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import './Hero.css'
import Navbar from './Navbar'
import TypingText from './TypingText'
import WebGLBackground from './WebGLBackground'

const Hero = () => {
  const heroRef = useRef(null)
  const texts = ['IoT Engineer', 'Embedded Systems Developer', 'Innovation Creator', 'Problem Solver']

  return (
    <div className="hero" id="home" ref={heroRef}>
      <WebGLBackground />
      <div className="hero-overlay"></div>
      <Navbar />
      
      <div className="hero-content">
        <motion.div 
          className="hero-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="hero-greeting">// HELLO, I AM</span>
          <h1 className="hero-name">YOGABALAN B R</h1>
          <div className="hero-role">
            <span className="role-prefix">? </span>
            <TypingText texts={texts} speed={100} delay={2000} />
          </div>
          <p className="hero-description">
            Computer Science Engineering student passionate about IoT and Embedded Systems.
            Building innovative solutions that bridge the physical and digital world.
          </p>
          <div className="hero-buttons">
            <motion.button 
              className="neon-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })}
            >
              VIEW PROJECTS
            </motion.button>
            <motion.button 
              className="neon-btn outline"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              CONTACT ME
            </motion.button>
          </div>
        </motion.div>
        
        <motion.div 
          className="hero-right floating"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-stats glass-card">
            <div className="stat">
              <span className="stat-number">3+</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat">
              <span className="stat-number">1st</span>
              <span className="stat-label">Hackathon</span>
            </div>
            <div className="stat">
              <span className="stat-number">8+</span>
              <span className="stat-label">Technologies</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Hero
