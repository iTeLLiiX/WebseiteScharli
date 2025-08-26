const Hero = () => {
  return (
    <section id="home" className="relative bg-gradient-to-br from-primary-50 to-blue-100 section-padding">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Professioneller{' '}
              <span className="text-primary-600">Transport</span>{' '}
              & Umzug
            </h1>
            <p className="text-xl text-secondary-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              Sichere und zuverlässige Transportlösungen in ganz Deutschland. 
              Von privaten Umzügen bis hin zu gewerblichen Transporten - 
              wir sind Ihr vertrauensvoller Partner.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#contact" className="btn-primary text-lg px-8 py-4">
                Kostenloses Angebot
              </a>
              <a href="#services" className="btn-secondary text-lg px-8 py-4">
                Unsere Dienstleistungen
              </a>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl p-6 text-white text-center">
                <div className="text-4xl mb-4">🚛</div>
                <h3 className="text-xl font-semibold mb-2">Express-Transport</h3>
                <p className="text-primary-100">Schnelle Lieferung in ganz Deutschland</p>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 bg-white rounded-full p-4 shadow-lg">
              <div className="text-2xl">📦</div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-full p-4 shadow-lg">
              <div className="text-2xl">🏠</div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-8 border-t border-primary-200">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">500+</div>
            <div className="text-secondary-600">Erfolgreiche Transporte</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">24/7</div>
            <div className="text-secondary-600">Verfügbarkeit</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">100%</div>
            <div className="text-secondary-600">Zufriedenheit</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">50+</div>
            <div className="text-secondary-600">Städte bedient</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
