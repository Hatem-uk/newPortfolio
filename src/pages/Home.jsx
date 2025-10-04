import React from 'react'
import { motion } from 'framer-motion'
import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Projects from '../components/sections/Projects'
import Services from '../components/sections/Services'
import Testimonials from '../components/sections/Testimonials'
import Contact from '../components/sections/Contact'

const Home = () => {
  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 }
  }

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.8
  }

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="min-h-screen"
    >
      <Hero />
      <About />
      <Projects />
      <Services />
      <Testimonials />
      <Contact />
    </motion.div>
  )
}

export default Home
