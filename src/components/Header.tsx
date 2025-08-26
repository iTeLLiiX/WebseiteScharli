interface HeaderProps {
  isMenuOpen: boolean
  setIsMenuOpen: (open: boolean) => void
}

const Header = ({ isMenuOpen, setIsMenuOpen }: HeaderProps) => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container-max">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary-600">
              Thomas Scharli
            </h1>
            <span className="ml-2 text-sm text-secondary-500">Transport & Umzug</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-secondary-700 hover:text-primary-600 transition-colors">
              Start
            </a>
            <a href="#services" className="text-secondary-700 hover:text-primary-600 transition-colors">
              Dienstleistungen
            </a>
            <a href="#about" className="text-secondary-700 hover:text-primary-600 transition-colors">
              Über uns
            </a>
            <a href="#contact" className="text-secondary-700 hover:text-primary-600 transition-colors">
              Kontakt
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a href="#contact" className="btn-primary">
              Angebot anfordern
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <a href="#home" className="text-secondary-700 hover:text-primary-600 transition-colors">
                Start
              </a>
              <a href="#services" className="text-secondary-700 hover:text-primary-600 transition-colors">
                Dienstleistungen
              </a>
              <a href="#about" className="text-secondary-700 hover:text-primary-600 transition-colors">
                Über uns
              </a>
              <a href="#contact" className="text-secondary-700 hover:text-primary-600 transition-colors">
                Kontakt
              </a>
              <a href="#contact" className="btn-primary text-center">
                Angebot anfordern
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
