# Hatem Rabea - Portfolio Website

An award-winning personal portfolio website built with React, Tailwind CSS, and Framer Motion. This portfolio showcases modern web development skills with cinematic animations, dark/light themes, and perfect responsiveness.

## 🚀 Features

### ✨ Design & User Experience
- **Modern & Elegant Design**: Apple-level smoothness with premium aesthetics
- **Dark/Light Theme**: Seamless theme switching with system preference detection
- **Responsive Design**: Perfect responsiveness across all devices
- **Custom Cursor**: Interactive cursor with hover effects
- **Smooth Scrolling**: Buttery-smooth scrolling with Lenis
- **Micro-interactions**: Delightful hover and click animations

### 🎨 Visual Elements
- **Cinematic Animations**: Framer Motion powered animations
- **Glassmorphism Effects**: Modern glass-like UI components
- **Gradient Backgrounds**: Beautiful color transitions
- **Parallax Effects**: Subtle depth and movement
- **Floating Elements**: Animated background elements
- **Loading Animations**: Smooth preloader with morphing logo

### 📱 Sections
1. **Hero Section**: Fullscreen intro with typewriter animation
2. **About Section**: Skills grid with animated progress bars
3. **Projects Section**: Featured project cards with hover effects
4. **Services Section**: Service cards with staggered animations
5. **Testimonials Section**: Auto-playing carousel with glassmorphism
6. **Contact Section**: Elegant contact form with animations

### 🛠 Technical Features
- **React Router**: Seamless navigation between pages
- **Project Detail Pages**: Dedicated pages for each project
- **Form Handling**: Contact form with validation and animations
- **SEO Optimized**: Meta tags, Open Graph, and structured data
- **Performance Optimized**: Lazy loading, code splitting, and optimization
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support

## 🧱 Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Smooth Scrolling**: Lenis
- **Routing**: React Router DOM
- **Icons**: React Icons
- **Intersection Observer**: React Intersection Observer

## 🎨 Color Palette

- **Primary**: #3fa0a1 (Teal)
- **Dark**: #1f2630 (Dark Blue-Gray)
- **Light**: #f4f6f9 (Light Gray)
- **Gradients**: Soft teal gradients throughout

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/hatemrabea/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
# or
yarn build
```

### Preview Production Build

```bash
npm run preview
# or
yarn preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── sections/          # Page sections
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Services.jsx
│   │   ├── Testimonials.jsx
│   │   └── Contact.jsx
│   ├── Navbar.jsx         # Navigation component
│   ├── Footer.jsx         # Footer component
│   ├── Preloader.jsx      # Loading screen
│   ├── ScrollProgress.jsx # Scroll progress indicator
│   └── CustomCursor.jsx   # Custom cursor component
├── pages/
│   ├── Home.jsx           # Home page
│   └── ProjectDetail.jsx  # Project detail page
├── contexts/
│   └── ThemeContext.jsx   # Theme management
├── data/
│   └── projects.js        # Project data
├── hooks/
│   └── useIntersectionObserver.js # Custom hooks
├── utils/
│   ├── smoothScroll.js    # Smooth scrolling setup
│   ├── animations.js      # Animation variants
│   └── performance.js     # Performance utilities
├── App.jsx                # Main app component
├── main.jsx               # App entry point
└── index.css              # Global styles
```

## 🎯 Customization

### Adding New Projects

1. **Update project data** in `src/data/projects.js`
2. **Add project images** to `public/images/`
3. **Update project details** in the data structure

### Changing Colors

1. **Update Tailwind config** in `tailwind.config.js`
2. **Modify CSS variables** in `src/index.css`
3. **Update gradient classes** throughout components

### Adding New Sections

1. **Create section component** in `src/components/sections/`
2. **Import and add** to `src/pages/Home.jsx`
3. **Update navigation** in `src/components/Navbar.jsx`

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎨 Animation Guidelines

- **Duration**: 0.3s - 0.8s for most animations
- **Easing**: easeOut for natural feel
- **Stagger**: 0.1s - 0.2s between elements
- **Hover**: Subtle scale and lift effects

## 🚀 Performance Tips

1. **Lazy load images** for better performance
2. **Use React.memo** for expensive components
3. **Optimize animations** for 60fps
4. **Minimize bundle size** with code splitting
5. **Use Web Vitals** for performance monitoring

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Contact

**Hatem Rabea**
- Email: hatem@example.com
- LinkedIn: [linkedin.com/in/hatemrabea](https://linkedin.com/in/hatemrabea)
- GitHub: [github.com/hatemrabea](https://github.com/hatemrabea)

## 🙏 Acknowledgments

- **Framer Motion** for smooth animations
- **Tailwind CSS** for utility-first styling
- **React Icons** for beautiful icons
- **Lenis** for smooth scrolling
- **Vite** for fast development

---

Made with ❤️ and lots of ☕ by Hatem Rabea
