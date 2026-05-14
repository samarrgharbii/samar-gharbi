import { 
  GraduationCap,
  BookOpen,
  Calendar,
  MapPin,
  Star,
  Award,
  ChevronRight,
  Globe,
  Clock,
  Users,
  Target,
  Zap,
  School,
  Trophy,
  BookMarked,
  Shield,
  Code,
  Lock,
  Bug,
  Network,
  GitMerge
} from "lucide-react"

export default function Education() {
  const educationHistory = [
    {
      degree: "Bachelor's Degree in Computer Systems Engineering",
      period: "2022 – 2025",
      institution: "Higher Institute of Computer Science and Communication Technologies",
      location: "Sousse, Tunisia",
      icon: <GraduationCap className="w-6 h-6" />,
      color: "from-neonMagenta to-violet",
      status: "completed"
    },
    {
      degree: "Baccalaureate in Computer Science",
      period: "2021 – 2022",
      institution: "Said Boubaker High School",
      location: "Moknine, Tunisia",
      icon: <School className="w-6 h-6" />,
      color: "from-violet to-deepPurple",
      status: "completed"
    }
  ]

  const certifications = [
    {
      title: "CTF – Chichack Competition",
      period: "2022",
      institution: "National Cybersecurity Competition",
      icon: <Shield className="w-5 h-5" />,
      color: "from-neonMagenta to-coralPink",
      description: "Participation in Capture The Flag cybersecurity competitions"
    },
    {
      title: "Python Programming (Level 1 & 2)",
      period: "2024",
      institution: "CISCO Certified Training", 
      icon: <Code className="w-5 h-5" />,
      color: "from-violet to-deepPurple",
      description: "Advanced Python programming certification"
    },
    {
      title: "Cybersecurity",
      period: "2023",
      institution: "Member of Securinet Club", 
      icon: <Lock className="w-5 h-5" />,
      color: "from-coralPink to-softPink",
      description: "Fundamentals of cybersecurity and best practices"
    },
    {
      title: "Web Development",
      period: "2023",
      institution: "GDCS Hackathon Competition",
      icon: <Globe className="w-5 h-5" />,
      color: "from-deepPurple to-violet",
      description: "Modern full-stack web development certification"
    },
    {
      title: "Cyber Threat Management",
      period: "2023",
      institution: "CISCO Training", 
      icon: <Bug className="w-5 h-5" />,
      color: "from-neonMagenta to-violet",
      description: "Cyber threat management and incident response"
    },
    {
      title: "English B2 Level Training", 
      period: "Oct 2025 – Feb 2026",
      institution: "ELITE MONASTIR",
      icon: <BookMarked className="w-5 h-5" />,
      color: "from-coralPink to-softPink",
      description: "Intensive professional and technical English training"
    }
  ]

  return (
    <section id="education" className="min-h-screen py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900/30 to-black">
      <div className="max-w-6xl mx-auto">
        
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center p-4 bg-gradient-to-r from-violet/20 to-deepPurple/20 rounded-full mb-6 animate-fade-in">
            <GraduationCap className="w-8 h-8 text-violet animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-violet via-neonMagenta to-coralPink bg-clip-text text-transparent mb-4 animate-fade-in">
            Education & Certifications
          </h1>
          <p className="text-lg text-white/70 max-w-3xl mx-auto animate-fade-in animation-delay-200">
            Academic background and technical certifications that strengthen my skills in development and cybersecurity
          </p>
        </div>

        {/* Timeline Section */}
        <div className="relative mb-24">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-violet/30 via-neonMagenta/30 to-coralPink/30 animate-pulse"></div>
          
          <div className="space-y-12">
            {educationHistory.map((edu, index) => (
              <div 
                key={index}
                className={`relative ${index % 2 === 0 ? 'md:pr-1/2 md:pl-12' : 'md:pl-1/2 md:pr-12'} animate-fade-in`}
                style={{ animationDelay: `${(index + 1) * 0.2}s` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-neonMagenta to-violet z-10"></div>
                
                <div className="group relative overflow-hidden rounded-2xl p-6 ml-6 md:ml-0 bg-gradient-to-br from-gray-900/50 to-black/50 
                              border border-white/10 hover:border-violet/50 transition-all duration-500
                              hover:shadow-2xl hover:shadow-violet/20">
                  
                  {/* Hover gradient */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-violet/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative z-10">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                      <div className="flex items-center mb-3 md:mb-0">
                        <div className={`p-3 rounded-xl bg-gradient-to-br ${edu.color} text-white mr-4`}>
                          {edu.icon}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                          <div className="flex items-center text-sm text-white/60 mt-1">
                            <Calendar className="w-4 h-4 mr-1" />
                            {edu.period}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center text-sm text-white/60">
                        <MapPin className="w-4 h-4 mr-1" />
                        {edu.location}
                      </div>
                    </div>
                    
                    {/* Institution */}
                    <div className="mb-5">
                      <h4 className="text-lg font-semibold text-white/90">{edu.institution}</h4>
                    </div>
                    
                    {/* Status badge */}
                    <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30">
                      <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></div>
                      <span className="text-sm text-green-400 font-medium">Completed</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center p-3 bg-gradient-to-r from-coralPink/20 to-softPink/20 rounded-full mb-4">
              <Award className="w-6 h-6 text-coralPink" />
            </div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-white via-coralPink to-white bg-clip-text text-transparent mb-3">
              Technical Certifications
            </h2>
            <p className="text-white/60">Specialized certifications in development and security</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div 
                key={index}
                className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-gray-900/50 to-black/50 
                         border border-white/10 hover:border-coralPink/50 transition-all duration-500
                         hover:shadow-2xl hover:shadow-coralPink/20 animate-fade-in"
                style={{ animationDelay: `${(index + 3) * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-coralPink/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${cert.color} text-white mr-4`}>
                        {cert.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{cert.title}</h3>
                        <div className="flex items-center text-sm text-white/60 mt-1">
                          <Calendar className="w-4 h-4 mr-1" />
                          {cert.period}
                        </div>
                      </div>
                    </div>
                    
                    <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${cert.color.replace('from-', 'from-').replace('to-', 'to-')}/20 border ${cert.color.split(' ')[0].replace('from-', 'border-')}/30`}>
                      <span className={`text-sm ${cert.color.split(' ')[0].replace('from-', 'text-')} font-medium`}>
                        {cert.period.includes('2026') ? 'In Progress' : 'Certified'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-white/90 mb-2">{cert.institution}</h4>
                    <p className="text-white/70 text-sm">{cert.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}