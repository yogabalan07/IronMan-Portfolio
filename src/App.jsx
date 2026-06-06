import React, { useState, useEffect } from 'react'
import './App.css'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import Resume from './components/Resume'
import Contact from './components/Contact'
import FluidCursor from './components/FluidCursor'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="app-container">
      <FluidCursor />
      <main className="main-content">
        <Hero />
        <About />
        <Work />
        <Resume />
        <Contact />
      </main>
    </div>
  )
}

export default App
