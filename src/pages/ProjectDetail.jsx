import React from 'react'
import { motion } from 'framer-motion'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useInView } from 'react-intersection-observer'
import { getProjectById } from '../data/projects'
import { 
  FaArrowLeft, 
  FaExternalLinkAlt, 
  FaGithub, 
  FaCode,
  FaRocket,
  FaTrophy,
  FaLightbulb,
  FaChartLine
} from 'react-icons/fa'

const ProjectDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = getProjectById(id)
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  })

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-dark-900">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-dark-900 dark:text-light-50 mb-4">
            Project Not Found
          </h1>
          <p className="text-dark-600 dark:text-light-400 mb-8">
            The project you're looking for doesn't exist.
          </p>
          <Link
            to="/"
            className="btn-primary"
          >
            Back to Home
          </Link>
        </div>
      </div>
    )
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

  const imageVariants = {
    hidden: { opacity: 0, scale: 1.1 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-white dark:bg-dark-900 pt-20"
    >
      <div className="container-custom section-padding">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Back Button */}
          <motion.div variants={itemVariants} className="mb-8">
            <motion.button
              onClick={() => navigate(-1)}
              className="flex items-center space-x-2 text-dark-600 dark:text-light-400 hover:text-primary-500 transition-colors duration-300"
              whileHover={{ x: -5 }}
            >
              <FaArrowLeft size={16} />
              <span>Back to Projects</span>
            </motion.button>
          </motion.div>

          {/* Project Header */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary-500/10 text-primary-500 rounded-full text-sm font-medium mb-6">
              <span>{project.category}</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-display font-bold mb-6">
              {project.title}
            </h1>
            
            <p className="text-xl text-dark-600 dark:text-light-400 max-w-3xl mx-auto leading-relaxed mb-8">
              {project.longDescription}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group relative overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <span>View Live Demo</span>
                  <FaExternalLinkAlt size={14} />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </motion.a>

              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="flex items-center space-x-2">
                  <FaGithub size={16} />
                  <span>View Source</span>
                </span>
              </motion.a>
            </div>
          </motion.div>

          {/* Project Image */}
          <motion.div variants={imageVariants} className="mb-16">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-video relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center" style={{display: 'none'}}>
                  <div className="text-center text-white">
                    <div className="w-32 h-32 bg-white/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                      <span className="text-5xl font-bold">{project.title.charAt(0)}</span>
                    </div>
                    <p className="text-lg opacity-80">{project.title}</p>
                    <p className="text-sm opacity-60 mt-2">Project Screenshot</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Tech Stack */}
              <motion.div variants={itemVariants}>
                <h2 className="text-3xl font-bold text-dark-900 dark:text-light-50 mb-6 flex items-center space-x-3">
                  <FaCode className="text-primary-500" size={28} />
                  <span>Tech Stack</span>
                </h2>
                <div className="flex flex-wrap gap-3">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-light-200 dark:bg-dark-700 text-dark-700 dark:text-light-300 rounded-full text-sm font-medium hover:bg-primary-500 hover:text-white transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Features */}
              <motion.div variants={itemVariants}>
                <h2 className="text-3xl font-bold text-dark-900 dark:text-light-50 mb-6 flex items-center space-x-3">
                  <FaRocket className="text-primary-500" size={28} />
                  <span>Key Features</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.features.map((feature, index) => (
                    <motion.div
                      key={feature}
                      className="flex items-start space-x-3 p-4 bg-light-50 dark:bg-dark-800 rounded-xl border border-light-200 dark:border-dark-700"
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    >
                      <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 bg-white rounded-full" />
                      </div>
                      <span className="text-dark-700 dark:text-light-300">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Challenges */}
              <motion.div variants={itemVariants}>
                <h2 className="text-3xl font-bold text-dark-900 dark:text-light-50 mb-6 flex items-center space-x-3">
                  <FaLightbulb className="text-primary-500" size={28} />
                  <span>Challenges & Solutions</span>
                </h2>
                <div className="space-y-4">
                  {project.challenges.map((challenge, index) => (
                    <motion.div
                      key={challenge}
                      className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-xl"
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                    >
                      <p className="text-dark-700 dark:text-light-300">{challenge}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Learnings */}
              <motion.div variants={itemVariants}>
                <h2 className="text-3xl font-bold text-dark-900 dark:text-light-50 mb-6 flex items-center space-x-3">
                  <FaTrophy className="text-primary-500" size={28} />
                  <span>Key Learnings</span>
                </h2>
                <div className="space-y-4">
                  {project.learnings.map((learning, index) => (
                    <motion.div
                      key={learning}
                      className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-xl"
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                    >
                      <p className="text-dark-700 dark:text-light-300">{learning}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Results */}
              <motion.div variants={itemVariants}>
                <h2 className="text-2xl font-bold text-dark-900 dark:text-light-50 mb-6 flex items-center space-x-3">
                  <FaChartLine className="text-primary-500" size={24} />
                  <span>Results</span>
                </h2>
                <div className="space-y-4">
                  {project.results.map((result, index) => (
                    <motion.div
                      key={result}
                      className="p-4 bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-700 rounded-xl"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.6, delay: 1.1 + index * 0.1 }}
                    >
                      <p className="text-dark-700 dark:text-light-300 font-medium">{result}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Project Gallery Placeholder */}
              <motion.div variants={itemVariants}>
                <h2 className="text-2xl font-bold text-dark-900 dark:text-light-50 mb-6">
                  Gallery
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {project.images.slice(0, 4).map((image, index) => (
                    <motion.div
                      key={index}
                      className="aspect-square rounded-xl overflow-hidden relative"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      <img 
                        src={image} 
                        alt={`${project.title} - Image ${index + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none'
                          e.target.nextSibling.style.display = 'flex'
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white" style={{display: 'none'}}>
                        <span className="text-xs opacity-80">Image {index + 1}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Quick Links */}
              <motion.div variants={itemVariants}>
                <h2 className="text-2xl font-bold text-dark-900 dark:text-light-50 mb-6">
                  Quick Links
                </h2>
                <div className="space-y-3">
                  <motion.a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-light-50 dark:bg-dark-800 rounded-xl border border-light-200 dark:border-dark-700 hover:border-primary-300 dark:hover:border-primary-600 transition-all duration-300 group"
                    whileHover={{ x: 5 }}
                  >
                    <span className="font-medium text-dark-700 dark:text-light-300">Live Demo</span>
                    <FaExternalLinkAlt size={14} className="text-primary-500 group-hover:translate-x-1 transition-transform duration-300" />
                  </motion.a>

                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-light-50 dark:bg-dark-800 rounded-xl border border-light-200 dark:border-dark-700 hover:border-primary-300 dark:hover:border-primary-600 transition-all duration-300 group"
                    whileHover={{ x: 5 }}
                  >
                    <span className="font-medium text-dark-700 dark:text-light-300">Source Code</span>
                    <FaGithub size={14} className="text-primary-500 group-hover:scale-110 transition-transform duration-300" />
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Back to Projects */}
          <motion.div 
            variants={itemVariants}
            className="text-center mt-16"
          >
            <motion.button
              onClick={() => navigate('/')}
              className="btn-secondary group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center space-x-2">
                <FaArrowLeft size={16} />
                <span>Back to All Projects</span>
              </span>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default ProjectDetail
