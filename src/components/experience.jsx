/* eslint-disable react-hooks/purity */
import { useState } from 'react'
import { Calendar, Code, Users, Briefcase, Building, Target, Zap, Globe, Cpu, Database, Layers, Rocket } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      id: 1,
      title: "Frontend Developer Freelancer",
      company: "CodeNosa", 
      period: "2025 - Present",
      description: "Development of modern web applications.",
      icon: <Code className="w-6 h-6" />,
      color: "from-purple-500 to-pink-500",
      borderColor: "border-purple-500/30",
      bgColor: "bg-purple-500/10",
      tags: ["React", "Next.js", "TypeScript", "Tailwind", "CSS", "HTML", "JavaScript"],
    },
    {
      id: 2,
      title: "Computer Science Teacher",
      company: "Schoolty Moknine",
      period: "2024 - Present",
      description: "Teaching programming fundamentals and algorithms. Training students in Python, HTML, CSS, and JavaScript.",
      icon: <Users className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500",
      borderColor: "border-blue-500/30",
      bgColor: "bg-blue-500/10",
      tags: ["Python", "JavaScript", "HTML/CSS", "Pedagogy"],
    },
    {
      id: 3,
      title: "Development Intern",
      company: "SW Consulting",
      period: "Feb 2025 – Jun 2025",
      description: "Design and development of a Smart Feeder for automated poultry feeding management.",
      icon: <Cpu className="w-6 h-6" />,
      color: "from-green-500 to-emerald-500",
      borderColor: "border-green-500/30",
      bgColor: "bg-green-500/10",
      tags: ["IoT", "Arduino", "Embedded Systems", "Flutter", "Firebase"],
    },
    {
      id: 4,
      title: "Team Leader",
      company: "Alpha Nettoyage",
      period: "Seasonal 2023",
      description: "Team supervision and daily task organization to ensure smooth operations.",
      icon: <Target className="w-6 h-6" />,
      color: "from-orange-500 to-red-500",
      borderColor: "border-orange-500/30",
      bgColor: "bg-orange-500/10",
      tags: ["Management", "Organization", "Coordination", "Planning"],
    },
    {
      id: 5,
      title: "Administrative Assistant",
      company: "Matelassage du Sahel Co.",
      period: "Seasonal 2025",
      description: "Accounting and administrative support: invoice management, payments, employee records, payroll, and HR operations coordination.",
      icon: <Briefcase className="w-6 h-6" />,
      color: "from-indigo-500 to-violet-500",
      borderColor: "border-indigo-500/30",
      bgColor: "bg-indigo-500/10",
      tags: ["Accounting", "HR", "Management", "Administration"],
    }
  ]

  const [hoveredCard, setHoveredCard] = useState(null)

  return (
    <section id="experience" className="relative py-20 px-4 md:px-8 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/50 to-black" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neonMagenta/20 to-transparent" />
      
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-px h-px bg-white/5 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-gradient-to-r from-neonMagenta/10 to-purple-600/10 border border-white/10 mb-6">
            <Briefcase className="w-8 h-8 text-neonMagenta" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Professional
            </span>
            <span className="text-neonMagenta ml-3">Experience</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A diverse background combining web development, teaching, and management
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-neonMagenta/30 to-transparent">
            <div className="absolute inset-0 bg-gradient-to-b from-neonMagenta via-purple-500 to-blue-500 animate-pulse" style={{ height: '100%' }} />
          </div>

          {/* Experience Cards */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                onMouseEnter={() => setHoveredCard(exp.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Timeline dot */}
                <div className="absolute left-2 md:left-1/2 transform md:-translate-x-1/2 z-10">
                  <div className={`relative w-8 h-8 rounded-full border-2 ${exp.borderColor} ${exp.bgColor} flex items-center justify-center transition-all duration-300 ${
                    hoveredCard === exp.id ? 'scale-125 shadow-lg shadow-neonMagenta/50' : ''
                  }`}>
                    <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${exp.color} opacity-0 transition-opacity duration-300 ${
                      hoveredCard === exp.id ? 'opacity-100' : ''
                    }`} />
                    <div className="relative text-white">
                      {exp.icon}
                    </div>
                  </div>
                </div>

                {/* Card */}
                <div className={`ml-12 md:ml-0 md:w-5/12 ${
                  index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'
                }`}>
                  <div className={`p-6 rounded-2xl border ${exp.borderColor} ${exp.bgColor} backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-neonMagenta/20 ${
                    hoveredCard === exp.id ? 'border-neonMagenta/50' : ''
                  }`}>
                    {/* Card header */}
                    <div className={`flex items-center justify-between mb-4 ${
                      index % 2 === 0 ? 'flex-row-reverse' : ''
                    }`}>
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${exp.color} shadow-lg`}>
                        {exp.icon}
                      </div>
                      <span className="text-sm text-gray-400 bg-black/50 px-3 py-1 rounded-full border border-white/10">
                        {exp.period}
                      </span>
                    </div>

                    {/* Card content */}
                    <h3 className="text-xl font-bold text-white mb-2">{exp.title}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <Building className="w-4 h-4 text-gray-400" />
                      <span className="text-neonMagenta font-medium">{exp.company}</span>
                    </div>
                    
                    <p className="text-gray-300 mb-4 leading-relaxed">{exp.description}</p>

                    {/* Tags */}
                    <div className={`flex flex-wrap gap-2 mb-4 ${index % 2 === 0 ? 'justify-end' : ''}`}>
                      {exp.tags.map(tag => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs rounded-full bg-white/5 text-gray-300 border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Hover effect */}
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${exp.color} opacity-0 transition-opacity duration-300 -z-10 ${
                      hoveredCard === exp.id ? 'opacity-5 blur-xl' : ''
                    }`} />
                  </div>
                </div>

                {/* Empty space for alignment */}
                <div className="md:w-5/12" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}