import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { scrollTo } from '../../utils/smoothScroll'
import { FaArrowDown, FaCode, FaRocket, FaPalette } from 'react-icons/fa'

const Hero = () => {
  const [currentText, setCurrentText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: false
  })

  const texts = [
    'Full-Stack Developer',
    'Laravel Specialist',
    'React Expert',
    'Problem Solver'
  ]

  useEffect(() => {
    const typeSpeed = 100
    const deleteSpeed = 50
    const pauseTime = 2000

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (currentIndex < texts.length) {
          if (currentText.length < texts[currentIndex].length) {
            setCurrentText(texts[currentIndex].slice(0, currentText.length + 1))
          } else {
            setTimeout(() => setIsDeleting(true), pauseTime)
          }
        } else {
          setCurrentIndex(0)
          setCurrentText('')
          setIsDeleting(false)
        }
      } else {
        if (currentText.length > 0) {
          setCurrentText(currentText.slice(0, -1))
        } else {
          setIsDeleting(false)
          setCurrentIndex((prev) => (prev + 1) % texts.length)
        }
      }
    }, isDeleting ? deleteSpeed : typeSpeed)

    return () => clearTimeout(timeout)
  }, [currentText, currentIndex, isDeleting, texts])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const floatingVariants = {
    float: {
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-hero-pattern opacity-30" />
      
      {/* Animated Background Blobs */}
      <motion.div
        className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-primary-500/20 to-primary-600/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
          x: [0, 50, 0],
          y: [0, -30, 0]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-primary-400/15 to-primary-500/15 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          rotate: [360, 180, 0],
          x: [0, -50, 0],
          y: [0, 30, 0]
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Floating Icons */}
      <motion.div
        variants={floatingVariants}
        animate="float"
        className="absolute top-1/4 left-1/4 text-primary-500/30"
      >
        <FaCode size={24} />
      </motion.div>
      
      <motion.div
        variants={floatingVariants}
        animate="float"
        className="absolute top-1/3 right-1/4 text-primary-500/30"
        transition={{ delay: 1 }}
      >
        <FaRocket size={20} />
      </motion.div>
      
      <motion.div
        variants={floatingVariants}
        animate="float"
        className="absolute bottom-1/3 left-1/3 text-primary-500/30"
        transition={{ delay: 2 }}
      >
        <FaPalette size={22} />
      </motion.div>

      <div className="container-custom section-padding relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Side - Text Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <motion.div variants={itemVariants} className="mb-6">
              <motion.h1 
                className="text-5xl lg:text-7xl font-display font-bold leading-tight"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <span className="text-dark-900 dark:text-light-50">Hi, I'm</span>
                <br />
                <span className="gradient-text">Hatem Rabea</span>
              </motion.h1>
            </motion.div>

            <motion.div variants={itemVariants} className="mb-8">
              <div className="text-2xl lg:text-3xl font-medium text-dark-700 dark:text-light-300 h-12 flex items-center justify-center lg:justify-start">
                <span className="mr-2">I'm a</span>
                <span className="gradient-text font-semibold min-h-[2rem] inline-block">
                  {currentText}
                  <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="ml-1"
                  >
                    |
                  </motion.span>
                </span>
              </div>
            </motion.div>

            <motion.p 
              variants={itemVariants}
              className="text-lg lg:text-xl text-dark-600 dark:text-light-400 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed"
            >
              Adaptable Full-Stack Web Developer with expertise in Laravel, PHP, MySQL, and React. 
              Specializing in building high-quality web solutions and leading cross-functional teams.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.button
                onClick={() => scrollTo('#projects', { duration: 1.2 })}
                className="btn-primary group relative overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10">Explore My Work</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </motion.button>

              <motion.button
                onClick={() => scrollTo('#contact', { duration: 1.2 })}
                className="btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get In Touch
              </motion.button>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div 
              variants={itemVariants}
              className="mt-16 flex justify-center lg:justify-start"
            >
              <motion.button
                onClick={() => scrollTo('#about', { duration: 1.2 })}
                className="flex flex-col items-center text-dark-500 dark:text-light-500 hover:text-primary-500 transition-colors duration-300"
                whileHover={{ y: -5 }}
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="text-sm font-medium mb-2">Scroll Down</span>
                <FaArrowDown size={20} />
              </motion.button>
            </motion.div>
          </div>

          {/* Right Side - Image */}
          <motion.div
            variants={itemVariants}
            className="relative flex justify-center lg:justify-end  order-1 mt-16 lg:mt-0 lg:order-2"
          >
            <motion.div
              className="relative"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              {/* Main Image Container */}
              <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full blur-2xl opacity-20 scale-110" />
                
                {/* Image Frame */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/20 dark:border-dark-700/20 shadow-2xl">
                  {/* Your actual image */}
                  <img 
                    src="/portfolio.png" 
                    alt="Hatem Rabea" 
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>

                {/* Floating Elements */}
                <motion.div
                  className="absolute -top-4 -right-4 w-16 h-16 bg-white dark:bg-dark-800 rounded-full flex items-center justify-center shadow-lg border border-primary-200 dark:border-primary-700"
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 5, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <FaCode className="text-primary-500" size={20} />
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-4 w-20 h-20 bg-white dark:bg-dark-800 rounded-full flex items-center justify-center shadow-lg border border-primary-200 dark:border-primary-700"
                  animate={{
                    y: [0, 10, 0],
                    rotate: [0, -5, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                >
                  <FaRocket className="text-primary-500" size={24} />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
