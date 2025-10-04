import React from 'react'
import { motion } from 'framer-motion'
import { scrollTo } from '../utils/smoothScroll'
import { 
  FaGithub, 
  FaLinkedin, 
  FaEnvelope, 
  FaArrowUp,
  FaHeart
} from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/hatemrabea', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://linkedin.com/in/hatemrabea', label: 'LinkedIn' },
    { icon: FaEnvelope, href: 'mailto:hatem@example.com', label: 'Email' },
  ]

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  const scrollToTop = () => {
    scrollTo(0, { duration: 1.2 })
  }

  return (
    <footer className="bg-white dark:bg-dark-900 border-t border-light-200 dark:border-dark-700">
      <div className="container-custom section-padding">
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                  <span className="text-white font-bold font-display">HR</span>
                </div>
                <span className="text-xl font-display font-bold gradient-text">
                  Hatem Rabea
                </span>
              </div>
              <p className="text-dark-600 dark:text-light-400 text-sm leading-relaxed">
                Passionate Web Developer creating elegant and functional digital experiences 
                that make a difference.
              </p>
              <div className="flex items-center space-x-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-dark-600 dark:text-light-400 hover:text-primary-500 hover:bg-primary-500/10 rounded-full transition-all duration-300"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold text-dark-900 dark:text-light-50">
                Quick Links
              </h3>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <motion.button
                      onClick={() => scrollTo(link.href, { duration: 1.2 })}
                      className="text-dark-600 dark:text-light-400 hover:text-primary-500 transition-colors duration-300 text-sm"
                      whileHover={{ x: 5 }}
                    >
                      {link.name}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold text-dark-900 dark:text-light-50">
                Let's Connect
              </h3>
              <div className="space-y-2 text-sm text-dark-600 dark:text-light-400">
                <p>📧 xavio1115@gmail.com</p>
                <p>📱 +20 110 198 0053</p>
                <p>🌍 Cairo, Egypt</p>
                <p>💼 Available for freelance projects</p>
              </div>
            </motion.div>
          </div>

          {/* Bottom Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-12 pt-8 border-t border-light-200 dark:border-dark-700"
          >
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-2 text-sm text-dark-600 dark:text-light-400">
                <span>© {currentYear} Hatem Rabea. Made with</span>
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <FaHeart className="text-red-500" />
                </motion.span>
                <span>and lots of ☕</span>
              </div>

              {/* Scroll to Top Button */}
              <motion.button
                onClick={scrollToTop}
                className="flex items-center space-x-2 px-4 py-2 bg-primary-500/10 hover:bg-primary-500/20 text-primary-500 rounded-full transition-all duration-300 text-sm font-medium"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Back to top</span>
                <FaArrowUp size={12} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
