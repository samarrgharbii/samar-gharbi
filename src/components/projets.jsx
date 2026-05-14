import { useState } from 'react';
import { 
  ExternalLink, Github, Globe, FileText,
  Search, Filter, X, ChevronDown,
  Code, Palette, Smartphone, Cpu,
  Terminal
} from 'lucide-react';
import smartfeederv from "../assets/video/smartfeeder.mp4";
import smartfeederi from "../assets/images/smartfeeder.png";
// Import PDF report
import smartfeederReport from "../assets/samar_gharbi_iot_2025.pdf";

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [hoveredProject, setHoveredProject] = useState(null);

  const filters = [
    { id: 'all', label: 'All Projects', icon: <Globe className="w-4 h-4" />, count: 1 },
    { id: 'mobile', label: 'Mobile', icon: <Smartphone className="w-4 h-4" />, count: 1 },
    { id: 'iot', label: 'IoT', icon: <Cpu className="w-4 h-4" />, count: 1 },
    { id: 'python', label: 'Python', icon: <Terminal className="w-4 h-4" />, count: 1 },
    { id: 'design', label: 'Design', icon: <Palette className="w-4 h-4" />, count: 1 }
  ];

  const projects = [
    {
      id: 1,
      title: "Smart Feeder",
      description: "Intelligent system for automated management of poultry feeding and hydration based on IoT and artificial intelligence.",
      category: "iot",
      tags: ["Flutter", "Dart", "C++", "Firebase", "ESP32", "AI", "HX711", "Stepper Motor", "Solenoid Valve", "Water Sensor"],
      image: smartfeederi,
      status: "completed",
      github: "https://github.com/SarraEnnouri/smartfeeder",
      demo: smartfeederv,
      report: smartfeederReport, // Added PDF report
      features: [
        "Automatic food distribution",
        "Intelligent hydration management",
        "Flutter mobile application",
        "Real-time alerts and statistics",
        "AI integration for optimization"
      ],
      tech: ["Flutter", "Dart", "C++", "Firebase", "ESP32"],
      icon: <Cpu className="w-6 h-6" />
    },
    // You can add other projects here with or without report
    // {
    //   id: 2,
    //   title: "Other project",
    //   // ... other properties
    //   report: null, // No report for this project
    // }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesCategory = selectedFilter === 'all' || project.category === selectedFilter;
    const matchesSearch = searchQuery === '' || 
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'live': return 'bg-neonMagenta/20 text-neonMagenta border-neonMagenta/30';
      case 'development': return 'bg-deepPurple/20 text-deepPurple border-deepPurple/30';
      case 'research': return 'bg-violet/20 text-violet border-violet/30';
      case 'completed': return 'bg-coralPink/20 text-coralPink border-coralPink/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'live': return 'Live';
      case 'development': return 'In Development';
      case 'research': return 'Research';
      case 'completed': return 'Completed';
      default: return status;
    }
  };

  return (
    <section id="projects" className="relative py-20 px-4 md:px-8 bg-black overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-violet/5 via-transparent to-coralPink/5 pointer-events-none" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-deepPurple/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-neonMagenta/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-gradient-to-r from-violet/10 to-coralPink/10 border border-white/10 mb-6 group hover:border-violet/30 transition-all duration-300">
            <Code className="w-8 h-8 text-violet group-hover:scale-110 transition-transform" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-softPink to-violet bg-clip-text text-transparent">
              My
            </span>
            <span className="text-coralPink ml-4">Projects</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto mb-8">
            A collection of innovative projects covering mobile development, web, IoT, Python, and design
          </p>
          
          {/* Stats with Report badge if available */}
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            {filters.map(filter => (
              <div 
                key={filter.id}
                className="flex flex-col items-center p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-violet/30 transition-all duration-300 cursor-pointer group relative"
                onClick={() => setSelectedFilter(filter.id)}
              >
                <div className="text-coralPink mb-2 group-hover:scale-110 transition-transform">
                  {filter.icon}
                </div>
                <span className="text-white text-sm font-medium">{filter.label}</span>
                <span className="text-gray-400 text-xs mt-1">{filter.count} project</span>
                
                {/* Flash/Badge to indicate projects with reports */}
                {filter.id === 'all' && projects.some(p => p.report) && (
                  <div className="absolute -top-2 -right-2 animate-pulse">
                    <div className="relative">
                      <div className="absolute inset-0 bg-neonMagenta rounded-full blur-sm"></div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Filters and Search */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-full md:w-auto flex-1 max-w-lg">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search for a project, technology..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-violet focus:shadow-lg focus:shadow-violet/10 transition-all"
              />
            </div>

            {/* Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-violet/30 transition-all"
            >
              <Filter className="w-5 h-5" />
              <span>Filter</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Filter Chips */}
          {showFilters && (
            <div className="mt-6 p-6 rounded-2xl bg-white/5 border border-white/10 animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Filter by category</h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                {filters.map(filter => (
                  <button
                    key={filter.id}
                    onClick={() => {
                      setSelectedFilter(filter.id);
                      setShowFilters(false);
                    }}
                    className={`px-4 py-2 rounded-full border transition-all flex items-center gap-2 ${
                      selectedFilter === filter.id
                        ? 'bg-violet/20 border-violet text-violet'
                        : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    {filter.icon}
                    {filter.label}
                    <span className="text-xs px-2 py-0.5 rounded-full bg-white/10">
                      {filter.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className="group relative bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-violet/30 transition-all duration-300 hover:shadow-2xl hover:shadow-violet/20"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Flash for project with report */}
              {project.report && (
                <div className="absolute -top-3 -right-3 z-20 animate-pulse">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-neonMagenta to-violet rounded-full blur-sm animate-ping"></div>
                  </div>
                </div>
              )}

              {/* Project Image/Icon */}
              <div className="relative h-48 overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                
                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                    {getStatusText(project.status)}
                  </span>
                </div>

                {/* Project Icon */}
                <div className="absolute bottom-4 left-4 p-3 rounded-xl bg-gradient-to-r from-violet/20 to-coralPink/20 border border-white/10">
                  <div className="text-violet">
                    {project.icon}
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-coralPink transition-colors">
                    {project.title}
                  </h3>
                </div>

                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 rounded-full text-xs bg-deepPurple/10 text-deepPurple border border-deepPurple/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <div className="mb-6">
                  <div className="grid grid-cols-2 gap-2">
                    {project.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2 text-gray-400 text-sm">
                        <div className="w-1 h-1 rounded-full bg-softPink" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className={`grid ${project.report ? 'grid-cols-3' : 'grid-cols-2'} gap-2 pt-4 border-t border-white/10`}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white transition-all group/btn"
                  >
                    <Github className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                    <span className="text-sm font-medium">Code</span>
                  </a>
                  
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-gradient-to-r from-deepPurple to-violet text-white hover:shadow-lg hover:shadow-violet/30 transition-all group/btn"
                  >
                    <ExternalLink className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                    <span className="text-sm font-medium">Demo</span>
                  </a>

                  {/* Report Button */}
                  {project.report && (
                    <a
                      href={project.report}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-gradient-to-r from-coralPink to-neonMagenta text-white hover:shadow-lg hover:shadow-neonMagenta/30 transition-all group/btn animate-pulse hover:animate-none"
                    >
                      <FileText className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                      <span className="text-sm font-medium">Report</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Hover Overlay */}
              {hoveredProject === project.id && (
                <div className="absolute inset-0 bg-gradient-to-br from-violet/5 to-coralPink/5 pointer-events-none" />
              )}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center p-6 rounded-2xl bg-white/5 border border-white/10 mb-6">
              <Search className="w-12 h-12 text-gray-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">No projects found</h3>
            <p className="text-gray-400 max-w-md mx-auto mb-8">
              No projects match your search criteria. Try another filter or search term.
            </p>
            <button
              onClick={() => {
                setSelectedFilter('all');
                setSearchQuery('');
              }}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet to-coralPink text-white font-medium hover:shadow-lg hover:shadow-violet/30 transition-all"
            >
              View all projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}