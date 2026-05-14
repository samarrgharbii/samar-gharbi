import { Heart, Coffee } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const links = [
    { name: "Contact", href: "#" },
    { name: "Legal Notice", href: "#" },
    { name: "GitHub", href: "#" },
  ]

  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 py-6 flex flex-col items-center space-y-4">

        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-600">
            <span className="font-bold text-white">SG</span>
          </div>
          <span className="text-lg font-semibold text-gray-900 dark:text-white">
            Samar Gharbi
          </span>
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
          © {currentYear} Samar Gharbi • All rights reserved
        </p>

        {/* Credits */}
        <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center justify-center">
          Designed with
          <Heart className="w-3 h-3 mx-1 text-red-500 fill-red-500" />
          and
          <Coffee className="w-3 h-3 mx-1 text-amber-600" />
        </p>

        {/* Links */}
        <div className="flex items-center space-x-6 text-sm pt-2">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

      </div>
    </footer>
  )
}