import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const TypingText = ({ texts, speed = 100, delay = 2000 }) => {
  const [currentText, setCurrentText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      const fullText = texts[currentIndex]
      
      if (isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length - 1))
      } else {
        setCurrentText(fullText.substring(0, currentText.length + 1))
      }
      
      if (!isDeleting && currentText === fullText) {
        setTimeout(() => setIsDeleting(true), delay)
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false)
        setCurrentIndex((currentIndex + 1) % texts.length)
      }
    }, speed)
    
    return () => clearTimeout(timeout)
  }, [currentText, currentIndex, isDeleting, texts, speed, delay])

  return (
    <motion.span 
      className="typing-text"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{ color: '#FFFFFF' }}
    >
      {currentText}
      <span style={{ color: '#00E5FF' }}>|</span>
    </motion.span>
  )
}

export default TypingText
