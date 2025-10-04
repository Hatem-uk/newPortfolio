import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  FaReact, 
  FaJs, 
  FaCode,
  FaHtml5, 
  FaCss3Alt,
  FaGitAlt,
  FaDatabase,
  FaServer,
  FaCloud
} from 'react-icons/fa'

const About = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  })

  const skills = [
    { name: 'Laravel', icon: FaServer, level: 95, color: 'from-red-400 to-red-600' },
    { name: 'PHP', icon: FaCode, level: 90, color: 'from-purple-400 to-purple-600' },
    { name: 'React', icon: FaReact, level: 85, color: 'from-blue-400 to-blue-600' },
    { name: 'JavaScript', icon: FaJs, level: 90, color: 'from-yellow-400 to-yellow-600' },
    { name: 'MySQL', icon: FaDatabase, level: 95, color: 'from-blue-500 to-blue-700' },
    { name: 'HTML5', icon: FaHtml5, level: 95, color: 'from-orange-400 to-orange-600' },
    { name: 'CSS3', icon: FaCss3Alt, level: 90, color: 'from-blue-400 to-blue-600' },
    { name: 'Bootstrap', icon: FaCss3Alt, level: 85, color: 'from-purple-400 to-purple-600' },
    { name: 'Git', icon: FaGitAlt, level: 85, color: 'from-gray-400 to-gray-600' },
    { name: 'Docker', icon: FaServer, level: 75, color: 'from-blue-400 to-blue-600' },
    { name: 'Firebase', icon: FaCloud, level: 80, color: 'from-orange-400 to-orange-600' },
    { name: 'Redis', icon: FaDatabase, level: 75, color: 'from-red-400 to-red-600' }
  ]

  const experiences = [
    {
      year: '2022 - Present',
      title: 'Freelance Full Stack Developer',
      company: 'Self-Employed',
      description: 'Built and delivered 9+ full-stack web applications using Laravel and React. Refactored backend logic and optimized Eloquent ORM queries, reducing database response time by up to 50%.'
    },
    {
      year: '2023 - 2024',
      title: 'Web Development Intern',
      company: 'National Telecommunication Institute (NTI)',
      description: 'Built responsive full-stack web applications using Laravel, PHP, HTML, CSS, Bootstrap, and JavaScript. Leveraged Blade templates, Eloquent ORM, and MySQL.'
    },
    {
      year: '2023',
      title: 'Web Design Intern',
      company: 'National Telecommunication Institute (NTI)',
      description: 'Developed and maintained web applications using HTML, CSS, Bootstrap, JavaScript, and MySQL. Built user-friendly interfaces and implemented features in collaboration with cross-functional teams.'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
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

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="about" className="py-20 bg-white dark:bg-dark-900 relative overflow-hidden">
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
              About <span className="gradient-text">Me</span>
            </motion.h2>
            <motion.p 
              className="text-xl text-dark-600 dark:text-light-400 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Passionate about creating digital experiences that combine beautiful design with powerful functionality.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left Side - Story */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <motion.p 
                  className="text-dark-700 dark:text-light-300 leading-relaxed mb-6"
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  I'm an adaptable Full-Stack Web Developer with expertise in Laravel, PHP, MySQL, Bootstrap, and JavaScript. 
                  I specialize in building high-quality web solutions and have experience leading cross-functional teams 
                  including frontend, UI/UX, and analysis teams to deliver projects aligned with business goals.
                </motion.p>

                <motion.p 
                  className="text-dark-700 dark:text-light-300 leading-relaxed mb-6"
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  I have successfully built and delivered 9+ full-stack web applications, with proven results including 
                  50% reduction in database response time, 40% improvement in page load times, and 35% enhancement 
                  in API response speed through optimization techniques.
                </motion.p>

                <motion.p 
                  className="text-dark-700 dark:text-light-300 leading-relaxed"
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  I'm a strong problem-solver with the ability to optimize performance and guide teams under pressure. 
                  My experience includes working with enterprise-scale applications, payment gateways, and real-time 
                  systems that handle thousands of concurrent users.
                </motion.p>
              </div>

              {/* Experience Timeline */}
              <motion.div 
                className="space-y-6"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <h3 className="text-2xl font-semibold text-dark-900 dark:text-light-50 mb-6">
                  Experience
                </h3>
                {experiences.map((exp, index) => (
                  <motion.div
                    key={index}
                    className="relative pl-8 border-l-2 border-primary-200 dark:border-primary-700"
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                  >
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-primary-500 rounded-full" />
                    <div className="bg-white dark:bg-dark-800 p-4 rounded-lg shadow-sm border border-light-200 dark:border-dark-700">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                        <h4 className="font-semibold text-dark-900 dark:text-light-50">{exp.title}</h4>
                        <span className="text-sm text-primary-500 font-medium">{exp.year}</span>
                      </div>
                      <p className="text-primary-600 dark:text-primary-400 font-medium text-sm mb-2">{exp.company}</p>
                      <p className="text-dark-600 dark:text-light-400 text-sm">{exp.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Side - Skills */}
            <motion.div 
              variants={itemVariants}
              className="space-y-8"
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="text-2xl font-semibold text-dark-900 dark:text-light-50 text-center lg:text-left">
                Technical Skills
              </h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    variants={skillVariants}
                    className="group relative"
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="bg-white dark:bg-dark-800 p-4 rounded-xl shadow-sm border border-light-200 dark:border-dark-700 hover:shadow-lg transition-all duration-300 text-center">
                      {/* Skill Icon */}
                      <div className="flex justify-center mb-3">
                        <div className={`p-3 rounded-full bg-gradient-to-r ${skill.color} text-white shadow-lg`}>
                          <skill.icon size={24} />
                        </div>
                      </div>
                      
                      {/* Skill Name */}
                      <h4 className="font-medium text-dark-900 dark:text-light-50 text-sm mb-2">
                        {skill.name}
                      </h4>
                      
                      {/* Progress Bar */}
                     
                      
                      {/* Percentage */}
                      
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Additional Info */}
              <motion.div 
                className="bg-gradient-to-r from-primary-500/10 to-primary-600/10 p-6 rounded-xl border border-primary-200 dark:border-primary-700"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 1 }}
              >
                <h4 className="font-semibold text-dark-900 dark:text-light-50 mb-3">
                  What I Do Best
                </h4>
                <ul className="space-y-2 text-sm text-dark-600 dark:text-light-400">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-500 rounded-full" />
                    <span>Building responsive, accessible web applications</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-500 rounded-full" />
                    <span>Optimizing performance and user experience</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-500 rounded-full" />
                    <span>Collaborating with cross-functional teams</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-500 rounded-full" />
                    <span>Mentoring junior developers</span>
                  </li>
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
