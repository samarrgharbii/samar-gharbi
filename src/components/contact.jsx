import { useState, useEffect, useRef } from 'react'
import { 
  Mail, Github, Linkedin, Instagram, Facebook, 
  MessageCircle, Send, User, MessageSquare, 
  MapPin, Phone, Calendar, CheckCircle, 
  Clock, Globe, ExternalLink
} from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    subject: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [timezone, setTimezone] = useState('')
  const [currentTime, setCurrentTime] = useState('')
  const formRef = useRef(null)

  // Get local timezone
  useEffect(() => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    setTimezone(tz.split('/')[1] || tz)
    
    // Update current time
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
      }))
    }
    
    updateTime()
    const interval = setInterval(updateTime, 60000) // Update every minute
    
    return () => clearInterval(interval)
  }, [])

  const socialLinks = [
    {
      icon: <Github className="w-5 h-5" />,
      name: "GitHub",
      link: "https://github.com/samarrgharbii",
      color: "hover:bg-gray-800 hover:shadow-gray-500/20",
      bgColor: "bg-gray-900/30",
      username: "@samarrgharbii"
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      name: "LinkedIn",
      link: "https://www.linkedin.com/in/samar-gharbi-729171368/", 
      color: "hover:bg-blue-700 hover:shadow-blue-500/20",
      bgColor: "bg-blue-900/20",
      username: "Samar Gharbi"
    },
    {
      icon: <Instagram className="w-5 h-5" />,
      name: "Instagram",
      link: "https://www.instagram.com/sa_mar_gh/",
      color: "hover:bg-gradient-to-r hover:from-pink-600 hover:to-purple-600 hover:shadow-pink-500/20",
      bgColor: "bg-pink-900/20",
      username: "@sa_mar_gh"
    },
    {
      icon: <Facebook className="w-5 h-5" />,
      name: "Facebook",
      link: "https://www.facebook.com/SaMaR.8ArBi",
      color: "hover:bg-blue-600 hover:shadow-blue-500/20",
      bgColor: "bg-blue-900/20",
      username: "Samar Gharbi"
    },
    {
      icon: <MessageCircle className="w-5 h-5" />,
      name: "WhatsApp",
      link: "https://wa.me/2165620865",
      color: "hover:bg-green-600 hover:shadow-green-500/20",
      bgColor: "bg-green-900/20",
      username: "+216 56 208 650"
    },
    {
      icon: <Mail className="w-5 h-5" />,
      name: "Email",
      link: "mailto:samargharbi36@gmail.com",
      color: "hover:bg-gradient-to-r hover:from-red-600 hover:to-orange-500 hover:shadow-red-500/20",
      bgColor: "bg-red-900/20",
      username: "samargharbi36@gmail.com"
    }
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate sending with validation
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      setFormData({ name: '', email: '', message: '', subject: '' })
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false)
      }, 5000)
      
      // Scroll to top of form
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 1500)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSocialClick = (e, socialName) => {
    e.preventDefault()
    window.open(e.currentTarget.href, '_blank', 'noopener,noreferrer')
    // Simulated analytics tracking
    console.log(`Social link clicked: ${socialName}`)
  }

  const contactMethods = [
    {
      icon: <Phone className="w-4 h-4" />,
      label: "Phone",
      value: "+216 28 171 910",
      link: "tel:+21628171910",
      subtitle: "Call me between 9AM and 6PM"
    },
    {
      icon: <Mail className="w-4 h-4" />,
      label: "Email",
      value: "samargharbi36@gmail.com",
      link: "mailto:samargharbi36@gmail.com",
      subtitle: "Response within 24 hours"
    },
    {
      icon: <MapPin className="w-4 h-4" />,
      label: "Location",
      value: "Moknine, Monastir",
      subtitle: "Tunisia - Local time"
    }
  ]

  return (
    <section id="contact" className="relative py-20 px-4 md:px-8 bg-black overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-neonMagenta/5 via-transparent to-purple-600/5 pointer-events-none" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-neonMagenta/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-gradient-to-r from-neonMagenta/10 to-purple-600/10 border border-white/10 mb-6 group hover:border-neonMagenta/30 transition-all duration-300">
            <MessageSquare className="w-8 h-8 text-neonMagenta group-hover:scale-110 transition-transform" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Contact
            </span>
            <span className="text-neonMagenta ml-3 animate-pulse">Me</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-4">
            Let's discuss your next project or opportunity
          </p>
          <div className="inline-flex items-center gap-2 text-sm text-gray-500">
            <Clock className="w-4 h-4" />
            <span>Local time: {currentTime} ({timezone})</span>
            <Globe className="w-4 h-4 ml-2" />
            <span>Available now</span>
          </div>
        </div>

        {isSubmitted && (
          <div className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-green-900/30 to-emerald-900/30 border border-green-500/30 animate-fade-in">
            <div className="flex items-center gap-4">
              <div className="p-2 rounded-full bg-green-500/20">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Message sent!</h3>
                <p className="text-gray-300">Thank you for your message. I'll get back to you as soon as possible.</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact form */}
          <div 
            ref={formRef}
            className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-sm rounded-2xl border border-white/10 p-8 shadow-2xl shadow-purple-900/10 hover:shadow-purple-900/20 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Send className="w-6 h-6 text-neonMagenta" />
                Send a message
              </h3>
              <span className="text-xs text-gray-500 px-3 py-1 rounded-full bg-white/5">
                All fields are required
              </span>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-2 text-gray-300 mb-2 text-sm font-medium">
                    <User className="w-4 h-4" />
                    Full name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neonMagenta focus:shadow-lg focus:shadow-neonMagenta/10 transition-all hover:border-white/20"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-gray-300 mb-2 text-sm font-medium">
                    <Mail className="w-4 h-4" />
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neonMagenta focus:shadow-lg focus:shadow-neonMagenta/10 transition-all hover:border-white/20"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-gray-300 mb-2 text-sm font-medium">
                  <MessageSquare className="w-4 h-4" />
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neonMagenta focus:shadow-lg focus:shadow-neonMagenta/10 transition-all hover:border-white/20"
                  placeholder="Subject of your message"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="flex items-center gap-2 text-gray-300 text-sm font-medium">
                    <MessageSquare className="w-4 h-4" />
                    Message
                  </label>
                  <span className="text-xs text-gray-500">
                    {formData.message.length}/500 characters
                  </span>
                </div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  maxLength={500}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neonMagenta focus:shadow-lg focus:shadow-neonMagenta/10 transition-all hover:border-white/20 resize-none"
                  placeholder="Describe your project, your needs, or ask me your questions..."
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-gradient-to-r from-neonMagenta to-purple-600 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-neonMagenta/30 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send message
                      <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
                <p className="text-center text-gray-500 text-xs mt-3">
                  I commit to responding within 24 business hours
                </p>
              </div>
            </form>
          </div>

          {/* Social networks and information */}
          <div className="space-y-8">
            {/* Contact information */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <MessageCircle className="w-6 h-6 text-neonMagenta" />
                Direct contact
              </h3>
              
              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <div 
                    key={index} 
                    className="p-6 rounded-2xl border border-white/10 bg-gradient-to-r from-white/5 to-transparent hover:from-white/10 hover:to-white/5 transition-all duration-300 group hover:border-white/20"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-gradient-to-r from-neonMagenta/20 to-purple-600/20 group-hover:from-neonMagenta/30 group-hover:to-purple-600/30 transition-all">
                          {method.icon}
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">{method.label}</p>
                          {method.link ? (
                            <a 
                              href={method.link} 
                              className="text-white font-medium hover:text-neonMagenta transition-colors flex items-center gap-2"
                            >
                              {method.value}
                              <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </a>
                          ) : (
                            <p className="text-white font-medium">{method.value}</p>
                          )}
                          <p className="text-gray-500 text-sm mt-1">{method.subtitle}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social networks */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Globe className="w-6 h-6 text-neonMagenta" />
                  Social networks
                </h3>
                <span className="text-xs text-gray-500 px-3 py-1 rounded-full bg-white/5">
                  Click to visit
                </span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    onClick={(e) => handleSocialClick(e, social.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-4 rounded-xl border border-white/10 ${social.bgColor} ${social.color} transition-all duration-300 hover:scale-[1.02] hover:shadow-lg flex flex-col items-center justify-center gap-3 group relative overflow-hidden`}
                  >
                    <div className="text-white group-hover:scale-110 transition-transform z-10">
                      {social.icon}
                    </div>
                    <div className="text-center z-10">
                      <span className="text-white text-sm font-medium block">{social.name}</span>
                      <span className="text-gray-400 text-xs truncate w-full block">
                        {social.username}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="p-6 rounded-2xl border border-white/10 bg-gradient-to-r from-neonMagenta/10 to-purple-600/10 hover:from-neonMagenta/15 hover:to-purple-600/15 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Availability
                  </h4>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-green-400 text-sm font-medium">
                      Available for new projects
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white font-bold text-lg">{currentTime}</div>
                  <div className="text-gray-400 text-sm">{timezone}</div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Working hours:</span>
                  <span className="text-white font-medium">9AM - 6PM (GMT+1)</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Response time:</span>
                  <span className="text-neonMagenta font-semibold">Less than 24h</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Languages:</span>
                  <span className="text-white font-medium">FR, EN, AR</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}