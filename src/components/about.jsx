import { Sparkles, Code2, Smartphone, Layout, Users, Target, Globe, Award } from 'lucide-react'
import profilePhoto from '../assets/images/samar.jpeg'
export default function About() {
  return (
    <div  id="about-me"  className=" min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white pt-20">
      {/* Hero Section avec photo */}
      <section cl  assName="relative overflow-hidden py-12 md:py-20 lg:py-28">
        {/* Arrière-plan animé néon magenta */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-magenta/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-3/4 left-1/3 w-64 h-64 bg-deepPurple/20 rounded-full blur-3xl animate-pulse delay-500"></div>
          <div className="absolute top-1/2 right-1/4 w-48 h-48 bg-coralPink/15 rounded-full blur-2xl animate-pulse delay-1500"></div>
          {/* Effets de grille néon */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,0,255,0.05)_0%,transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(161,102,255,0.05)_0%,transparent_50%)]"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
              
              {/* Photo de profil avec effet néon magenta */}
              <div className="relative lg:w-2/5">
                <div className="relative group">
                  {/* Effets de halo néon magenta */}
                  <div className="absolute -inset-4 bg-gradient-to-r from-magenta via-violet to-deepPurple rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition-all duration-700 animate-pulse-slow"></div>
                  <div className="absolute -inset-3 bg-gradient-to-r from-violet to-softPink rounded-2xl blur-xl opacity-25 group-hover:opacity-40 transition-all duration-500"></div>
                  <div className="absolute -inset-2 bg-gradient-to-r from-magenta/40 to-coralPink/40 rounded-xl blur-lg opacity-20"></div>
                  
                  {/* Conteneur photo avec bordure néon */}
                  <div className="relative rounded-2xl overflow-hidden border-2 border-white/10 group-hover:border-magenta/50 transition-all duration-500 shadow-2xl shadow-black/50 group-hover:shadow-[0_0_30px_rgba(255,0,255,0.3)]">
                    <img 
                      src={profilePhoto} 
                      alt="Samar Gharbi - Frontend Developer"
                      className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    {/* Overlay gradient néon */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute inset-0 bg-gradient-to-tr from-magenta/10 via-transparent to-violet/10 mix-blend-overlay"></div>
                  </div>
                  
                  {/* Badge web dev néon */}
                  <div className="absolute -bottom-3 -right-3 bg-gradient-to-br from-gray-900 to-black border border-magenta/40 rounded-lg px-4 py-2 shadow-lg backdrop-blur-sm">
                    <div className="flex items-center gap-2">
                      <Layout size={16} className="text-magenta-400 animate-pulse" />
                      <span className="text-sm font-semibold text-gray-200">Web Dev</span>
                    </div>
                  </div>
                  
                  {/* Badge principal animé néon */}
                  <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-magenta to-violet text-white px-6 py-3 rounded-full font-bold shadow-[0_0_25px_rgba(255,0,255,0.5)] animate-float">
                    <div className="flex items-center gap-2">
                      <Sparkles size={18} className="animate-spin-slow" />
                      <span>Open to Work</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Présentation texte avec thème néon */}
              <div className="lg:w-3/5">
                {/* Badge About Me néon */}
                <div className="inline-flex items-center gap-3 bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-xl rounded-full px-5 py-3 mb-8 border border-white/20 group hover:border-magenta/50 transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,0,255,0.2)]">
                  <div className="relative">
                    <Sparkles size={20} className="text-magenta animate-[sparkle_2s_ease-in-out_infinite]" />
                  </div>
                  <span className="text-sm font-semibold tracking-wider text-gray-200">ABOUT ME</span>
                </div>

                {/* Titre avec effet néon */}
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-tight">
                  <span className="bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent">
                    Samar
                  </span>
                  <span className="bg-gradient-to-r from-magenta via-violet to-softPink bg-clip-text text-transparent ml-4 animate-gradient">
                    Gharbi
                  </span>
                  <span className="block text-3xl md:text-4xl lg:text-5xl font-bold text-gray-300 mt-6">
                    <span className="relative inline-block">
                      <span className="relative z-10 bg-gradient-to-r from-magenta via-violet to-coralPink bg-clip-text text-transparent animate-gradient">
                        Frontend Developer
                        </span>
                      <span className="absolute -inset-1 bg-gradient-to-r from-magenta/20 via-violet/20 to-coralPink/20 blur opacity-75 animate-pulse"></span>
                    </span>
                  </span>
                </h1>

                {/* Description avec highlights néon */}
                <div className="space-y-8 mb-12">
                  <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-light tracking-wide">
                    <span className="relative">
                      <span className="absolute -left-3 top-1/2 transform -translate-y-1/2 w-1.5 h-8 bg-gradient-to-b from-magenta to-violet rounded-full animate-pulse"></span>
                      <span className="text-magenta font-semibold relative">
                        Frontend Developer
                        <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-magenta to-transparent"></span>
                      </span>
                      {' '}with solid expertise in{' '}
                      <span className="text-violet font-medium hover:text-violet-300 transition-colors cursor-help" title="Cross-platform mobile development">Flutter</span>,{' '}
                      <span className="text-magenta font-medium hover:text-magenta-300 transition-colors cursor-help" title="Modern web development">React</span>,{' '}
                      <span className="text-coralPink font-medium hover:text-coralPink-300 transition-colors cursor-help" title="Interactive web applications">JavaScript</span>,{' '}
                      <span className="text-deepPurple font-medium hover:text-deepPurple-300 transition-colors cursor-help" title="Type-safe development">TypeScript</span>, and{' '}
                      <span className="text-softPink font-medium hover:text-softPink-300 transition-colors cursor-help" title="Styled Components, Tailwind CSS, etc.">
                        Modern CSS Frameworks
                      </span>.
                      Specialized in building responsive, accessible, and high-performance user interfaces.
                    </span>
                  </p>
                  
                  <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-light tracking-wide">
                    <span className="relative">
                      <span className="absolute -left-3 top-1/2 transform -translate-y-1/2 w-1.5 h-8 bg-gradient-to-b from-deepPurple to-violet rounded-full animate-pulse delay-500"></span>
                      I also have significant experience in{' '}
                      <span className="text-violet font-medium bg-violet/10 px-1 py-0.5 rounded">administrative roles</span> and{' '}
                      <span className="text-magenta font-medium bg-magenta/10 px-1 py-0.5 rounded">team management</span>, which has allowed me to develop strong{' '}
                      <span className="text-deepPurple font-medium bg-deepPurple/10 px-1 py-0.5 rounded">organizational skills</span>,{' '}
                      <span className="text-coralPink font-medium bg-coralPink/10 px-1 py-0.5 rounded">attention to detail</span>, and{' '}
                      <span className="text-softPink font-medium bg-softPink/10 px-1 py-0.5 rounded">practical project management</span> capabilities.
                    </span>
                  </p>
                </div>

                {/* Call to Action néon */}
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="#contact"
                    className="relative px-6 py-3 bg-gradient-to-r from-magenta to-violet text-white font-medium rounded-full hover:opacity-90 transition-all duration-300 flex items-center gap-2 group overflow-hidden"
                  >
                    <span className="relative z-10">Contact Me</span>
                    <Sparkles size={16} className="relative z-10" />
                    <span className="absolute inset-0 bg-gradient-to-r from-magenta via-violet to-deepPurple opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                    <span className="absolute -inset-1 bg-gradient-to-r from-magenta/30 via-violet/30 to-deepPurple/30 blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                  </a>
                  <a 
                    href="#projects"
                    className="relative px-6 py-3 bg-white/5 backdrop-blur-sm text-white font-medium rounded-full border border-white/10 hover:border-magenta/30 transition-all duration-300 flex items-center gap-2 group hover:shadow-[0_0_20px_rgba(255,0,255,0.2)]"
                  >
                    <span>View Projects</span>
                    <Award size={16} className="group-hover:text-magenta transition-colors" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}