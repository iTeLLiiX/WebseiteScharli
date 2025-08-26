const About = () => {
  return (
    <section id="about" className="section-padding bg-secondary-50">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Über Thomas Scharli Transport
            </h2>
            <p className="text-lg text-secondary-600 mb-6">
              Seit über 10 Jahren sind wir Ihr vertrauensvoller Partner für alle Transport- und Umzugsbedürfnisse. 
              Mit unserem erfahrenen Team und modernster Ausstattung garantieren wir Ihnen einen professionellen 
              und stressfreien Service.
            </p>
            <p className="text-lg text-secondary-600 mb-8">
              Wir verstehen, dass jeder Transport einzigartig ist. Deshalb bieten wir maßgeschneiderte Lösungen, 
              die genau auf Ihre Anforderungen zugeschnitten sind. Von der ersten Beratung bis zur finalen Lieferung 
              stehen wir Ihnen zur Seite.
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-start">
                <div className="bg-primary-100 rounded-lg p-3 mr-4">
                  <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Versicherter Transport</h4>
                  <p className="text-sm text-secondary-600">Alle Transporte sind vollständig versichert</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-primary-100 rounded-lg p-3 mr-4">
                  <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Pünktlichkeit</h4>
                  <p className="text-sm text-secondary-600">Zuverlässige Termineinhalte</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-primary-100 rounded-lg p-3 mr-4">
                  <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Erfahrenes Team</h4>
                  <p className="text-sm text-secondary-600">Professionelle und geschulte Mitarbeiter</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-primary-100 rounded-lg p-3 mr-4">
                  <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Express-Service</h4>
                  <p className="text-sm text-secondary-600">Schnelle Lieferung bei Bedarf</p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual/Stats */}
          <div className="space-y-6">
            {/* Experience Card */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">10+</div>
                <div className="text-lg font-semibold text-gray-900 mb-1">Jahre Erfahrung</div>
                <div className="text-secondary-600">Im Transport- und Umzugsgeschäft</div>
              </div>
            </div>

            {/* Fleet Card */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">15+</div>
                <div className="text-lg font-semibold text-gray-900 mb-1">Fahrzeuge</div>
                <div className="text-secondary-600">Moderne und gut gewartete Flotte</div>
              </div>
            </div>

            {/* Coverage Card */}
            <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl p-6 text-white text-center">
              <div className="text-2xl font-bold mb-2">Ganz Deutschland</div>
              <div className="text-primary-100">Wir liefern in alle Bundesländer</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
