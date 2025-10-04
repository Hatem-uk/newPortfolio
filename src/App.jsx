import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

// Components
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import ScrollProgress from './components/ScrollProgress'
import CustomCursor from './components/CustomCursor'
import ThemeProvider from './contexts/ThemeContext'

// Pages
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'

// Smooth scroll setup
import { setupSmoothScroll } from './utils/smoothScroll'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSmoothScrollReady, setIsSmoothScrollReady] = useState(false)

  useEffect(() => {
    // Simulate loading time for preloader
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    // Setup smooth scrolling after component mounts
    const setupScroll = async () => {
      await setupSmoothScroll()
      setIsSmoothScrollReady(true)
    }

    setupScroll()

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <Preloader />
  }

  return (
    <ThemeProvider>
      <Router>
        <div className="App relative">
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/project/:id" element={<ProjectDetail />} />
            </Routes>
          </AnimatePresence>
          
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  )
}

export default App
