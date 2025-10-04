export const projects = [
  {
    id: 'rct-platform',
    title: 'RCT Platform - Real Estate & Construction Management',
    description: 'A comprehensive real estate and construction management platform integrating e-commerce, investment opportunities, and project management in a single unified system.',
    longDescription: 'Developed a comprehensive real estate and construction management platform integrating e-commerce, investment opportunities, and project management in a single unified system. The platform serves real estate investors, construction companies, and end users with a complete ecosystem for property management and development. Features include property listing system, investment platform, multi-seller marketplace, construction project management, and financial payment system.',
    image: '/RCT/mockup 1.png',
    images: [
      '/RCT/mockup 1.png',
      '/RCT/mockup 2.png',
      '/RCT/mockup 3.png',
      '/RCT/mockup 4.png',
      '/RCT/mockup 5.png',
      '/RCT/mockup 6.png',
      '/RCT/mockup 7.png',
      '/RCT/mobile mockup.png',
      '/RCT/screencapture-rctapp-2025-09-25-23_06_57.png',
      '/RCT/screencapture-rctapp-en-seller-login-2025-09-25-23_09_40.png',
      '/RCT/screencapture-rctapp-en-seller-register-2025-09-25-23_09_23.png',
      '/RCT/screencapture-rctapp-en-whoWeAre-2025-09-25-23_08_50.png',
      '/RCT/Screenshot 2025-09-25 225854.png',
      '/RCT/Screenshot 2025-09-25 225956.png',
      '/RCT/Screenshot 2025-09-25 230029.png',
      '/RCT/Screenshot 2025-09-25 230050.png',
      '/RCT/Screenshot 2025-09-25 230129.png'
    ],
    tech: ['Laravel 10', 'PHP 8.1+', 'MySQL', 'Redis', 'Bootstrap 5', 'AdminLTE 3', 'Laravel Sanctum', 'Firebase FCM'],
    features: [
      'Property listing system with approval workflow',
      'Investment opportunity platform with partial payments',
      'Multi-seller marketplace with vendor management',
      'Construction project cost calculator',
      'Real-time notification system',
      'Multi-language support (Arabic/English)',
      'Advanced file management system',
      'Role-based access control'
    ],
    challenges: [
      'Took over a failed real estate project originally built by a full dev team',
      'Stabilized legacy code and fixed critical logic issues within 1 month',
      'Implemented complex multi-vendor marketplace functionality',
      'Built dynamic form builder with schema-based forms'
    ],
    learnings: [
      'Advanced Laravel architecture with polymorphic relationships',
      'Complex business logic implementation for real estate industry',
      'Multi-language localization with RTL support',
      'Payment gateway integration and financial system development'
    ],
    results: [
      '55% improvement in API response speed',
      '50% reduction in page load time',
      '70% reduction in property listing time',
      '85% increase in user engagement',
      '90% improvement in payment processing efficiency'
    ],
    liveUrl: 'https://rctapp.com',
    githubUrl: 'https://github.com/hatemrabea/rct-platform',
    category: 'Full Stack',
    featured: true
  },
  {
    id: 'smart-parking-system',
    title: 'Smart Parking System - Saudi Arabia',
    description: 'A Flutter app + Laravel dashboard & API for parking management system starting in Jeddah and expanding across Saudi Arabia.',
    longDescription: 'Developed a comprehensive parking management system with Flutter mobile app and Laravel backend. Features include live availability tracking, booking system, partner control panel, and admin tools. The system is designed for enterprise-scale performance with 99.9% uptime and supports 10,000+ concurrent users.',
    image: '/parcking/laptop mockup.png',
    images: [
      '/parcking/laptop mockup.png',
      '/parcking/monitor mockup.png',
      '/parcking/tablet mockup.png',
      '/parcking/samrt phone mockup.png',
      '/parcking/samrt phone and laptop mockup.png',
      '/parcking/screencapture-salmon-cheetah-541363-hostingersite-ar-2025-09-24-01_23_06.png',
      '/parcking/screencapture-salmon-cheetah-541363-hostingersite-ar-whoWeAre-2025-09-24-01_23_46.png'
    ],
    tech: ['Laravel 10', 'Flutter', 'PHP 8.1+', 'MySQL', 'Redis', 'Firebase FCM', 'Google API', 'Docker'],
    features: [
      'Live parking availability tracking',
      'Real-time booking system',
      'Partner control panel',
      'Admin dashboard and analytics',
      'Push notifications via Firebase',
      'GPS location services',
      'Multi-language support',
      'Payment gateway integration'
    ],
    challenges: [
      'Building enterprise-scale performance architecture',
      'Implementing real-time availability updates',
      'Creating seamless mobile and web integration',
      'Optimizing for high concurrent user loads'
    ],
    learnings: [
      'Enterprise-grade Laravel architecture',
      'Real-time data synchronization',
      'Mobile app and web platform integration',
      'High-performance caching strategies'
    ],
    results: [
      'Sub-150ms API response times',
      '99.9% uptime reliability',
      '10,000+ concurrent user support',
      '5,000+ requests per second throughput',
      '95% cache hit ratio for optimal performance'
    ],
    liveUrl: 'https://salmon-cheetah-541363.hostingersite.com',
    githubUrl: 'https://github.com/hatemrabea/smart-parking-system',
    category: 'Full Stack',
    featured: true
  }
]

export const getProjectById = (id) => {
  return projects.find(project => project.id === id)
}

export const getFeaturedProjects = () => {
  return projects.filter(project => project.featured)
}
