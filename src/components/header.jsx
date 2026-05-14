import { useState, useEffect, useRef, useCallback } from 'react'
import { Menu, X, Sparkles, Github, Linkedin, Mail, ExternalLink, Code2 } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('about-me')
  const [scrollProgress, setScrollProgress] = useState(0)
  const menuRef = useRef(null)
  const scrollTimeoutRef = useRef(null)

  // Empêcher scroll quand menu ouvert
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
    return () => { document.body.style.overflow = 'auto' }
  }, [isMenuOpen])

  // Gérer le scroll avec throttling - LOGIQUE CORRIGÉE
  const handleScroll = useCallback(() => {
    if (scrollTimeoutRef.current) {
      return
    }

    scrollTimeoutRef.current = setTimeout(() => {
      setScrolled(window.scrollY > 50)
      
      // Calcul de la progression du scroll
      const winScroll = document.documentElement.scrollTop
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
      setScrollProgress(height > 0 ? Math.min((winScroll / height) * 100, 100) : 0)
      
      // Détection de la section active - LOGIQUE SIMPLIFIÉE ET CORRECTE
      const sections = [
        'about-me', 
        'projects', 
        'skills', 
        'experience', 
        'education', 
        'languages', 
        'contact'
      ]
      
      let current = 'about-me'
      const scrollPosition = window.scrollY + 100 // Offset pour le header
      
      // Si on est tout en haut, c'est "about-me"
      if (scrollPosition < 100) {
        setActiveSection('about-me')
        scrollTimeoutRef.current = null
        return
      }
      
      // Parcourir les sections pour trouver celle qui est la plus proche
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId)
        if (element) {
          const rect = element.getBoundingClientRect()
          const elementTop = rect.top + window.scrollY
          const elementBottom = elementTop + rect.height
          
          // Si l'élément est visible dans le viewport (avec une marge)
          if (elementTop <= scrollPosition && elementBottom > scrollPosition) {
            current = sectionId
            break
          }
        }
      }
      
      // Si aucune section n'est trouvée comme visible, 
      // trouver la section la plus proche du haut
      if (current === 'about-me' && scrollPosition > 100) {
        let closestSection = 'about-me'
        let smallestDistance = Infinity
        
        for (const sectionId of sections) {
          const element = document.getElementById(sectionId)
          if (element) {
            const rect = element.getBoundingClientRect()
            const elementTop = rect.top + window.scrollY
            const distance = Math.abs(elementTop - scrollPosition)
            
            if (distance < smallestDistance) {
              smallestDistance = distance
              closestSection = sectionId
            }
          }
        }
        current = closestSection
      }
      
      setActiveSection(current)
      scrollTimeoutRef.current = null
    }, 100)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    // Déclencher manuellement au chargement
    setTimeout(handleScroll, 100)
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }
    }
  }, [handleScroll])

  // Fermer le menu en cliquant à l'extérieur
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsMenuOpen(false)
      }
    }

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isMenuOpen])

  // Fermer le menu avec la touche ESC
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false)
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isMenuOpen])

  const navItems = [
    { name: 'About Me', href: '#about-me', id: 'about-me', icon: '🏠' },
    { name: 'Projects', href: '#projects', id: 'projects', icon: '🚀' },
    { name: 'Skills', href: '#skills', id: 'skills', icon: '⚡' },
    { name: 'Experience', href: '#experience', id: 'experience', icon: '💼' },
    { name: 'Education', href: '#education', id: 'education', icon: '🎓' },
    { name: 'Languages', href: '#languages', id: 'languages', icon: '🌐' },
    { name: 'Contact', href: '#contact', id: 'contact', icon: '📧' },
  ]

  const socialLinks = [
    { icon: <Github size={20} />, href: 'https://github.com/samarrgharbii', label: 'GitHub', color: 'hover:bg-gray-800' },
    { icon: <Linkedin size={20} />, href: 'https://www.linkedin.com/in/samar-gharbi-729171368/', label: 'LinkedIn', color: 'hover:bg-blue-700' },
    { icon: <Mail size={20} />, href: 'mailto:samargharbi36@gmail.com', label: 'Email', color: 'hover:bg-red-600' },
  ]

  const scrollToSection = useCallback((href) => {
    if (href === '#about-me') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
      setIsMenuOpen(false)
      setActiveSection('about-me')
      return
    }
    
    const el = document.querySelector(href)
    if (el) {
      const headerHeight = 80
      const elementPosition = el.getBoundingClientRect().top + window.pageYOffset
      const offsetPosition = elementPosition - headerHeight
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
      setIsMenuOpen(false)
      
      // Mettre à jour la section active après le défilement
      const sectionId = href.substring(1)
      setTimeout(() => {
        setActiveSection(sectionId)
      }, 500)
    }
  }, [])

  const NavButton = ({ item }) => (
    <button
      onClick={() => scrollToSection(item.href)}
      className={`px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 ${
        activeSection === item.id
          ? 'bg-gradient-to-r from-neonMagenta to-purple-600 text-white shadow-lg shadow-neonMagenta/20'
          : 'text-gray-300 hover:text-white hover:bg-white/5'
      }`}
      aria-label={`Navigate to ${item.name}`}
      aria-current={activeSection === item.id ? 'page' : undefined}
    >
      {item.name}
    </button>
  )

  return (
    <>
      <header 
        className={`fixed w-full z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-black/95 backdrop-blur-xl py-3 shadow-2xl border-b border-white/10'
            : 'bg-gradient-to-b from-black/90 to-transparent py-5'
        }`}
        role="banner"
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-center">
            
            {/* Logo avec animation - scrolle vers About Me (première section) */}
            <button 
              onClick={() => scrollToSection('#about-me')}
              className="group flex items-center space-x-3 hover:opacity-90 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-neonMagenta focus:ring-opacity-50 rounded-lg p-1"
              aria-label="Go to Home"
            >
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-neonMagenta via-purple-600 to-blue-500 
                  flex items-center justify-center shadow-lg group-hover:shadow-neonMagenta/30 transition-shadow duration-300">
                  <Code2 size={24} className="text-white" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-neonMagenta to-blue-500 rounded-full blur opacity-20 
                  group-hover:opacity-40 transition-opacity duration-300" />
              </div>
              <div className="text-left">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  Samar Gharbi
                </h1>
                <div className="flex items-center text-sm text-gray-400">
                  <Sparkles size={12} className="mr-1 text-neonMagenta" />
                  <span className="font-medium">Frontend Developer</span>
                </div>
              </div>
            </button>

            {/* Navigation desktop */}
            <nav 
              className="hidden lg:flex items-center space-x-1 bg-black/40 backdrop-blur-sm rounded-2xl p-1 border border-white/10"
              aria-label="Main navigation"
            >
              {navItems.map(item => (
                <NavButton key={item.id} item={item} />
              ))}
            </nav>

            {/* Social & menu */}
            <div className="flex items-center space-x-3">
              <div className="hidden md:flex items-center space-x-2">
                {socialLinks.map(link => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2.5 rounded-full bg-white/5 text-gray-300 hover:text-white 
                      ${link.color} transition-all duration-300 hover:scale-110 relative group focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50`}
                    aria-label={link.label}
                  >
                    {link.icon}
                    <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white 
                      text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                      {link.label}
                    </span>
                  </a>
                ))}
                <button 
                  onClick={() => scrollToSection('#contact')}
                  className="ml-2 px-5 py-2.5 bg-gradient-to-r from-neonMagenta to-purple-600 text-white 
                    rounded-lg hover:shadow-lg hover:shadow-neonMagenta/30 transition-all duration-300 
                    transform hover:scale-105 flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-neonMagenta focus:ring-opacity-50"
                  aria-label="Hire Me"
                >
                  <span>Hire Me</span>
                  <ExternalLink size={16} />
                </button>
              </div>

              {/* Bouton menu mobile */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`lg:hidden p-3 rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 ${
                  isMenuOpen 
                    ? 'bg-neonMagenta text-white rotate-90' 
                    : 'bg-white/5 text-gray-300 hover:bg-white/10'
                }`}
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Barre de progression scroll */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gray-700 to-transparent"
          role="progressbar"
          aria-label="Scroll progress"
          aria-valuenow={Math.round(scrollProgress)}
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div 
            className="h-full bg-gradient-to-r from-neonMagenta via-purple-500 to-blue-500 transition-all duration-300"
            style={{ 
              width: `${scrollProgress}%` 
            }}
          />
        </div>
      </header>

      {/* Menu mobile amélioré avec scroll */}
      {isMenuOpen && (
        <>
          <div 
            className="lg:hidden fixed inset-0 z-40 bg-black/80 backdrop-blur-sm transition-opacity duration-300" 
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />
          <div 
            ref={menuRef}
            id="mobile-menu"
            className="lg:hidden fixed top-0 right-0 z-50 h-screen w-80 bg-gradient-to-b from-gray-900 to-black 
              shadow-2xl transform transition-transform duration-300 ease-out"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <div className="h-full flex flex-col">
              {/* En-tête fixe */}
              <div className="p-8 flex-shrink-0 border-b border-gray-800">
                <div className="flex items-center space-x-3">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-neonMagenta to-purple-600 
                    flex items-center justify-center shadow-lg">
                    <Code2 size={28} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Samar Gharbi</h2>
                    <p className="text-gray-400 text-sm">Frontend Developer</p>
                  </div>
                </div>
              </div>
              
              {/* Liste défilante */}
              <div className="flex-1 overflow-y-auto">
                <div className="p-8">
                  <div className="space-y-2">
                    {navItems.map(item => (
                      <button
                        key={item.id}
                        onClick={() => scrollToSection(item.href)}
                        className={`w-full flex items-center space-x-3 p-4 rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 ${
                          activeSection === item.id
                            ? 'bg-gradient-to-r from-neonMagenta/20 to-purple-600/20 border-l-4 border-neonMagenta'
                            : 'hover:bg-white/5'
                        }`}
                        aria-label={`Navigate to ${item.name}`}
                        aria-current={activeSection === item.id ? 'page' : undefined}
                      >
                        <span className="text-xl">{item.icon}</span>
                        <span className={`text-lg ${
                          activeSection === item.id ? 'text-white font-bold' : 'text-gray-300'
                        }`}>
                          {item.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Pied de page fixe */}
              <div className="p-8 border-t border-gray-800 flex-shrink-0">
                <p className="text-gray-400 mb-4 text-center">Connect with me</p>
                <div className="flex justify-center space-x-4">
                  {socialLinks.map(link => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-3 rounded-full bg-white/5 text-gray-300 hover:text-white 
                        ${link.color} transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50`}
                      aria-label={link.label}
                    >
                      {link.icon}
                    </a>
                  ))}
                </div>
                <button 
                  onClick={() => scrollToSection('#contact')}
                  className="w-full mt-6 py-3.5 bg-gradient-to-r from-neonMagenta to-purple-600 
                    text-white rounded-xl hover:shadow-lg hover:shadow-neonMagenta/30 
                    transition-all duration-300 flex items-center justify-center space-x-2 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
                  aria-label="Get in Touch"
                >
                  <span className="font-semibold">Get In Touch</span>
                  <ExternalLink size={18} />
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}