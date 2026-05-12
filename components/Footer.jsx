export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-amber-400 flex items-center justify-center text-white font-bold text-sm">
              AB
            </div>
            <div>
              <div className="text-white font-semibold text-sm">AB Driving School</div>
              <div className="text-xs text-gray-500">Salford & Greater Manchester</div>
            </div>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap gap-5 text-sm justify-center">
            {['#home', '#about', '#pricing', '#areas', '#testimonials', '#contact'].map((href) => (
              <a
                key={href}
                href={href}
                className="capitalize hover:text-amber-400 transition-colors"
              >
                {href.replace('#', '')}
              </a>
            ))}
          </nav>

          {/* Phone */}
          <a
            href="tel:07871745275"
            className="text-sm hover:text-amber-400 transition-colors font-medium"
          >
            07871 745275
          </a>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} AB Driving School. All rights reserved.</p>
          <p>DVSA Approved · ThreeBestRated Award Winner</p>
        </div>
      </div>
    </footer>
  )
}
