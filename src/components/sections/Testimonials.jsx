import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa'

const Testimonials = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  })

  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const testimonials = [
    {
      id: 1,
      name: 'Real Estate Client',
      company: 'RCT Platform',
      role: 'Project Owner',
      image: '/api/placeholder/100/100',
      content: 'Hatem took over our failed real estate project and within one month stabilized the legacy code. Over 6 months, he added major features including multi-vendor marketplace and achieved 55% improvement in API response speed.',
      rating: 5
    },
    {
      id: 2,
      name: 'Parking System Client',
      company: 'Smart Parking Saudi',
      role: 'System Administrator',
      image: '/api/placeholder/100/100',
      content: 'The parking management system Hatem built delivers sub-150ms API response times with 99.9% uptime reliability. He created a seamless Flutter app and Laravel backend integration that handles 10,000+ concurrent users.',
      rating: 5
    },
    {
      id: 3,
      name: 'Freelance Client',
      company: 'Multiple Projects',
      role: 'Business Owner',
      image: '/api/placeholder/100/100',
      content: 'Hatem has delivered 9+ full-stack applications for us with consistent results: 50% reduction in database response time, 40% faster page loads, and 35% improved API speed. His optimization skills are exceptional.',
      rating: 5
    },
    {
      id: 4,
      name: 'NTI Supervisor',
      company: 'National Telecommunication Institute',
      role: 'Training Coordinator',
      image: '/api/placeholder/100/100',
      content: 'During his internship, Hatem demonstrated excellent skills in Laravel development and team collaboration. He scored 97% in our Web Development program and consistently delivered high-quality solutions.',
      rating: 5
    },
    {
      id: 5,
      name: 'Team Lead',
      company: 'Cross-functional Projects',
      role: 'Project Manager',
      image: '/api/placeholder/100/100',
      content: 'Hatem\'s ability to lead cross-functional teams including frontend, UI/UX, and analysis teams is remarkable. He guides teams under pressure and consistently delivers projects aligned with business goals.',
      rating: 5
    }
  ]

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [testimonials.length, isAutoPlaying])

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const goToTestimonial = (index) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const testimonialVariants = {
    enter: {
      opacity: 0,
      x: 300,
      scale: 0.8
    },
    center: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      x: -300,
      scale: 0.8,
      transition: {
        duration: 0.3,
        ease: "easeIn"
      }
    }
  }

  return (
    <section id="testimonials" className="py-20 bg-light-50 dark:bg-dark-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-tl from-primary-500/5 to-primary-600/5" />
      
      <div className="container-custom section-padding relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <motion.h2 
              className="text-4xl lg:text-5xl font-display font-bold mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6 }}
            >
              What <span className="gradient-text">Clients Say</span>
            </motion.h2>
            <motion.p 
              className="text-xl text-dark-600 dark:text-light-400 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Don't just take my word for it. Here's what my clients have to say about working with me.
            </motion.p>
          </motion.div>

          {/* Testimonials Carousel */}
          <motion.div 
            variants={itemVariants}
            className="relative max-w-4xl mx-auto"
          >
            <div className="relative h-96 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  variants={testimonialVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="glass-card rounded-3xl p-8 lg:p-12 text-center max-w-3xl mx-auto shadow-2xl">
                    {/* Quote Icon */}
                    <div className="flex justify-center mb-6">
                      <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center shadow-lg">
                        <FaQuoteLeft className="text-white" size={20} />
                      </div>
                    </div>

                    {/* Testimonial Content */}
                    <blockquote className="text-lg lg:text-xl text-dark-700 dark:text-light-300 leading-relaxed mb-8 font-medium">
                      "{testimonials[currentIndex].content}"
                    </blockquote>

                    {/* Rating */}
                    <div className="flex justify-center mb-6">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <FaStar className="text-yellow-400 mx-1" size={20} />
                        </motion.div>
                      ))}
                    </div>

                    {/* Client Info */}
                    <div className="flex flex-col lg:flex-row items-center justify-center space-y-4 lg:space-y-0 lg:space-x-6">
                      {/* Client Image */}
                      <div className="relative">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-lg">
                          <span className="text-2xl font-bold text-white">
                            {testimonials[currentIndex].name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary-500 rounded-full border-2 border-white dark:border-dark-800" />
                      </div>

                      {/* Client Details */}
                      <div className="text-center lg:text-left">
                        <h4 className="text-xl font-bold text-dark-900 dark:text-light-50">
                          {testimonials[currentIndex].name}
                        </h4>
                        <p className="text-primary-500 font-medium">
                          {testimonials[currentIndex].role}
                        </p>
                        <p className="text-dark-600 dark:text-light-400 text-sm">
                          {testimonials[currentIndex].company}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-center space-x-4 mt-8">
              <motion.button
                onClick={prevTestimonial}
                className="p-3 bg-white dark:bg-dark-800 hover:bg-primary-500 hover:text-white text-dark-600 dark:text-light-400 rounded-full shadow-lg transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Previous testimonial"
              >
                <FaChevronLeft size={16} />
              </motion.button>

              {/* Dots Indicator */}
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => goToTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'bg-primary-500 scale-125'
                        : 'bg-light-300 dark:bg-dark-600 hover:bg-primary-400'
                    }`}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <motion.button
                onClick={nextTestimonial}
                className="p-3 bg-white dark:bg-dark-800 hover:bg-primary-500 hover:text-white text-dark-600 dark:text-light-400 rounded-full shadow-lg transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Next testimonial"
              >
                <FaChevronRight size={16} />
              </motion.button>
            </div>

            {/* Auto-play Toggle */}
            <div className="text-center mt-4">
              <motion.button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className={`text-sm font-medium transition-colors duration-300 ${
                  isAutoPlaying 
                    ? 'text-primary-500' 
                    : 'text-dark-500 dark:text-light-500'
                }`}
                whileHover={{ scale: 1.05 }}
              >
                {isAutoPlaying ? 'Auto-play: On' : 'Auto-play: Off'}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
