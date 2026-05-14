import { 
  Code, 
  Smartphone, 
  Cpu, 
  Zap,
  Database, 
  Target,
  Users,
  MessageSquare,
  GitBranch,
  Globe,
  FileText,
  Wrench,
  Briefcase,
  Palette
} from "lucide-react"

export default function Skills() {
  const technicalSkills = [
    {
      category: "Frontend Development",
      icon: <Code className="w-6 h-6" />,
      color: "from-neonMagenta to-violet",
      items: ["React.js", "Next.js", "Tailwind CSS", "JavaScript/TypeScript", "HTML5/CSS3", "Bootstrap"]
    },
    {
      category: "Backend & APIs",
      icon: <Globe className="w-6 h-6" />,
      color: "from-violet to-deepPurple",
      items: [
     "REST APIs",
    "Node.js (Basics)",
    "Express.js (Basic)",
    "Authentication (JWT – Front usage)"
      ]
    },
    {
      category: "Mobile Development",
      icon: <Smartphone className="w-6 h-6" />,
      color: "from-coralPink to-softPink",
      items: ["Flutter", "Responsive Design", "Mobile UX"]
    },
    {
      category: "IoT & Embedded",
      icon: <Cpu className="w-6 h-6" />,
      color: "from-deepPurple to-violet",
      items: ["ESP32", "Sensors", "Automation", "Hardware Integration"]
    },
    {
      category: "Databases",
      icon: <Database className="w-6 h-6" />,
      color: "from-neonMagenta to-coralPink",
      items: ["MySQL", "MongoDB", "Firebase"]
    },
    {
      category: "Tools & Software",
      icon: <Briefcase className="w-6 h-6" />,
      color: "from-violet to-neonMagenta",
      items: ["Git/GitHub", "Figma", "Canva" ,"PowerBi", "Microsoft Office"]
    }
  ]

  const softSkills = [
    { name: "Leadership", icon: <Users className="w-5 h-5" />, description: "Team management & guidance" },
    { name: "Teaching", icon: <MessageSquare className="w-5 h-5" />, description: "IT education & training" },
    { name: "Communication", icon: <MessageSquare className="w-5 h-5" />, description: "Client relations & presentations" },
    { name: "Organization", icon: <FileText className="w-5 h-5" />, description: "Time management & prioritization" },
    { name: "Supervision", icon: <Wrench className="w-5 h-5" />, description: "Project oversight & quality control" },
    { name: "Administration", icon: <FileText className="w-5 h-5" />, description: "Process optimization & documentation" }
  ]

  return (
    <section id="skills" className="min-h-screen py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center p-4 bg-gradient-to-r from-neonMagenta/20 to-violet/20 rounded-full mb-6 animate-fade-in">
            <Zap className="w-8 h-8 text-neonMagenta animate-pulse" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-neonMagenta via-violet to-coralPink bg-clip-text text-transparent mb-4 animate-fade-in">
            My Skills & Expertise
          </h2>
          <p className="text-lg text-white/70 max-w-3xl mx-auto animate-fade-in animation-delay-200">
            Technical proficiency and professional capabilities developed through diverse projects and experiences
          </p>
        </div>

        {/* Technical Skills Grid */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-white via-neonMagenta to-white bg-clip-text text-transparent mb-3 animate-fade-in">
              Technical Expertise
            </h3>
            <p className="text-white/60 animate-fade-in animation-delay-200">
              Technologies and tools I master
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technicalSkills.map((skill, index) => (
              <div 
                key={index}
                className={`group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-gray-900/50 to-black/50 
                          border border-white/10 hover:border-neonMagenta/50 transition-all duration-300 
                          hover:shadow-2xl hover:shadow-neonMagenta/20 animate-fade-in animation-delay-${(index + 1) * 100}`}
                style={{ animationDelay: `${(index + 1) * 0.1}s` }}
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neonMagenta/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Category header */}
                <div className="flex items-center mb-5 relative z-10">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${skill.color} text-white transition-transform group-hover:scale-110`}>
                    {skill.icon}
                  </div>
                  <h4 className="ml-4 font-bold text-xl text-white">{skill.category}</h4>
                </div>
                
                {/* Skills list */}
                <div className="space-y-3 relative z-10">
                  {skill.items.map((item, itemIndex) => (
                    <div 
                      key={itemIndex}
                      className="flex items-center text-white/70 hover:text-white transition-colors group-hover:translate-x-2 duration-300"
                    >
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-neonMagenta to-violet mr-3 transform group-hover:scale-150 transition-transform" />
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-white via-violet to-white bg-clip-text text-transparent mb-3 animate-fade-in">
              Soft Skills
            </h3>
            <p className="text-white/60 animate-fade-in animation-delay-200">
              Interpersonal and professional abilities
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {softSkills.map((skill, index) => (
              <div 
                key={index}
                className="group flex flex-col items-center p-5 rounded-xl border border-white/10 
                         bg-gradient-to-br from-gray-900/50 to-black/50 hover:border-violet/50 
                         transition-all duration-300 hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${(index + 4) * 0.1}s` }}
              >
                <div className="p-3 rounded-lg bg-gradient-to-br from-violet to-deepPurple text-white mb-3 group-hover:scale-110 transition-transform">
                  {skill.icon}
                </div>
                <p className="font-bold text-white text-center text-sm mb-1">{skill.name}</p>
                <p className="text-xs text-white/60 text-center">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center animate-fade-in animation-delay-1000">
          <div className="relative overflow-hidden rounded-2xl p-12 md:p-16 bg-gradient-to-br from-gray-900/80 to-black/90 
                        border border-neonMagenta/30 shadow-2xl shadow-neonMagenta/20">
            
            {/* Animated gradient background */}
            <div className="absolute inset-0 bg-gradient-to-r from-neonMagenta/10 via-violet/10 to-coralPink/10 animate-gradient-x" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center p-4 bg-gradient-to-r from-neonMagenta to-violet rounded-full mb-6 animate-pulse">
                <MessageSquare className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-neonMagenta via-violet to-coralPink bg-clip-text text-transparent mb-4">
                Ready to Build Something Amazing?
              </h3>
              
              <p className="text-lg text-white/70 mb-10 max-w-2xl mx-auto">
                Let's collaborate on your next project. I bring technical expertise and creative problem-solving to every challenge.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#contact"
                  className="group px-8 py-4 bg-gradient-to-r from-neonMagenta to-violet text-white font-bold rounded-xl 
                           hover:from-violet hover:to-neonMagenta transition-all duration-300 
                           transform hover:-translate-y-1 hover:shadow-lg hover:shadow-neonMagenta/50 
                           flex items-center justify-center"
                >
                  Get in Touch
                  <span className="ml-2 group-hover:translate-x-2 transition-transform duration-300">→</span>
                </a>
                
                <a
                  href="#projects"
                  className="group px-8 py-4 border-2 border-white/20 text-white/80 font-bold rounded-xl 
                           hover:border-neonMagenta hover:text-white hover:bg-white/5 
                           transition-all duration-300 transform hover:-translate-y-1 
                           flex items-center justify-center"
                >
                  View Projects
                  <span className="ml-2 group-hover:translate-x-2 transition-transform duration-300">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}