import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  FaCode, 
  FaServer, 
  FaRocket, 
  FaDatabase,
  FaCloud,
  FaShieldAlt
} from 'react-icons/fa'

const Services = () => {
  const { ref, inView } = useInView({
    // Lower threshold and add rootMargin so the section is detected earlier on small screens.
    // Many mobile viewports won't meet a high threshold because elements are large; this helps trigger visibility sooner.
    threshold: 0.05,
    rootMargin: '0px 0px -20% 0px',
    triggerOnce: true
  })

  const services = [
    {
      icon: FaServer,
      title: 'Laravel Backend Development',
      description: 'Robust Laravel applications with optimized Eloquent ORM queries, reducing database response time by up to 50%.',
      features: ['Laravel 10 & PHP 8.1+', 'MySQL Database Design', 'API Development', 'Performance Optimization'],
      color: 'from-red-500 to-red-600'
    },
    {
      icon: FaCode,
      title: 'React Frontend Development',
      description: 'Modern React applications with component-based architecture and responsive design using Tailwind CSS.',
      features: ['React.js Development', 'Tailwind CSS', 'Component Architecture', 'Responsive Design'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: FaDatabase,
      title: 'Database Optimization',
      description: 'Advanced MySQL database design with optimized indexing and query performance improvements.',
      features: ['MySQL Optimization', 'Query Performance', 'Database Indexing', 'Data Integrity'],
      color: 'from-green-500 to-green-600'
    },
    {
      icon: FaRocket,
      title: 'Performance Enhancement',
      description: 'Comprehensive performance optimization achieving 40% faster page loads and 35% improved API response times.',
      features: ['Page Load Optimization', 'API Speed Enhancement', 'Caching Strategies', 'Code Refactoring'],
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: FaCloud,
      title: 'Payment Gateway Integration',
      description: 'Secure payment processing integration with multiple gateways including Stripe, PayPal, and regional providers.',
      features: ['Payment Gateway APIs', 'Secure Transactions', 'Multiple Providers', 'Transaction Tracking'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: FaShieldAlt,
      title: 'Team Leadership & Collaboration',
      description: 'Leading cross-functional teams including frontend, UI/UX, and analysis teams to deliver successful projects.',
      features: ['Team Leadership', 'Project Management', 'Cross-functional Collaboration', 'Problem Solving'],
      color: 'from-indigo-500 to-indigo-600'
    }
  ]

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

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="services" className="py-20 bg-white dark:bg-dark-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-primary-600/5" />
      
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
              My <span className="gradient-text">Services</span>
            </motion.h2>
            <motion.p 
              className="text-xl text-dark-600 dark:text-light-400 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Comprehensive web development services tailored to your business needs and goals.
            </motion.p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                variants={cardVariants}
                className="group relative"
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-white dark:bg-dark-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-light-200 dark:border-dark-700 group-hover:border-primary-300 dark:group-hover:border-primary-600 h-full">
                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-6 shadow-lg`}
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <service.icon className="text-white" size={28} />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-dark-900 dark:text-light-50 mb-4 group-hover:text-primary-500 transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-dark-600 dark:text-light-400 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <motion.li
                        key={feature}
                        className="flex items-center space-x-3 text-sm text-dark-600 dark:text-light-400"
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ duration: 0.4, delay: 0.5 + index * 0.1 + featureIndex * 0.05 }}
                      >
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.color}`} />
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Hover Glow Effect */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div 
            variants={itemVariants}
            className="text-center mt-16"
          >
            <div className="bg-gradient-to-r from-primary-500/10 to-primary-600/10 rounded-2xl p-8 border border-primary-200 dark:border-primary-700">
              <h3 className="text-2xl font-bold text-dark-900 dark:text-light-50 mb-4">
                Ready to Start Your Project?
              </h3>
              <p className="text-dark-600 dark:text-light-400 mb-6 max-w-2xl mx-auto">
                Let's discuss how I can help bring your ideas to life with cutting-edge technology 
                and exceptional user experience.
              </p>
              <motion.button
                onClick={() => {
                  const element = document.getElementById('contact')
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                className="btn-primary group relative overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10">Get In Touch</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
