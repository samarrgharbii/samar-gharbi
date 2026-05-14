import { Globe, CheckCircle } from 'lucide-react'

export default function Languages() {
  const languages = [
    {
      name: "Arabic",
      level: "Native language",
      flag: "🇹🇳",
      color: "border-blue-500/30 bg-blue-500/10",
      barColor: "from-blue-500 to-cyan-500"
    },
    {
      name: "French",
      level: "Technical",
      flag: "🇫🇷",
      color: "border-purple-500/30 bg-purple-500/10",
      barColor: "from-purple-500 to-pink-500"
    },
    {
      name: "English",
      level: "Upper-Intermediate",
      flag: "🇬🇧",
      color: "border-green-500/30 bg-green-500/10",
      barColor: "from-green-500 to-emerald-500"
    }
  ]

  return (
    <section id="languages" className="py-12 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 rounded-xl bg-gradient-to-r from-neonMagenta/10 to-purple-600/10 border border-white/10 mb-4">
            <Globe className="w-6 h-6 text-neonMagenta" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Languages
          </h2>
        </div>

        {/* Language Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {languages.map((lang) => (
            <div
              key={lang.name}
              className={`p-6 rounded-xl border ${lang.color} transition-all duration-300 hover:scale-[1.02]`}
            >
              {/* Flag & Language */}
              <div className="flex items-center gap-3 mb-4">
                <div className="text-3xl">{lang.flag}</div>
                <div>
                  <h3 className="text-xl font-bold text-white">{lang.name}</h3>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 text-green-500" />
                    <span className="text-neonMagenta text-sm">{lang.level}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}