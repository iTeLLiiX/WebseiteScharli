const Services = () => {
  const services = [
    {
      icon: "🚛",
      title: "Express-Transport",
      description: "Schnelle Lieferung von Waren und Gütern in ganz Deutschland. Zeitkritische Transporte mit höchster Priorität.",
      features: ["24/7 Verfügbarkeit", "GPS-Tracking", "Sofortige Lieferung"]
    },
    {
      icon: "🏠",
      title: "Privatumzug",
      description: "Professioneller und stressfreier Umzug für Privatpersonen. Wir kümmern uns um alles - von der Planung bis zur Einrichtung.",
      features: ["Vollservice", "Versicherung", "Auf- und Abbau"]
    },
    {
      icon: "🏢",
      title: "Büroumzug",
      description: "Effiziente Büroumzüge mit minimaler Geschäftsunterbrechung. Wir transportieren Ihre Ausstattung sicher und pünktlich.",
      features: ["IT-Equipment", "Möbeltransport", "Wochenend-Service"]
    },
    {
      icon: "📦",
      title: "Lagerung",
      description: "Sichere und klimatisierte Lagerung für Ihre Waren. Flexible Mietdauer und 24/7 Zugang möglich.",
      features: ["Klimatisierung", "Sicherheitssystem", "Flexible Mietdauer"]
    },
    {
      icon: "🚚",
      title: "Langstreckentransport",
      description: "Zuverlässige Transporte über große Distanzen. Europaweite Lieferungen mit professioneller Logistik.",
      features: ["Europaweit", "Cargo-Versicherung", "Dokumentation"]
    },
    {
      icon: "🧹",
      title: "Räumung",
      description: "Komplette Räumung von Wohnungen, Büros und Lagerräumen. Entsorgung und Recycling inklusive.",
      features: ["Vollständige Räumung", "Entsorgung", "Recycling"]
    }
  ]

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Unsere Dienstleistungen
          </h2>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
            Von privaten Umzügen bis hin zu gewerblichen Transporten - 
            wir bieten Ihnen maßgeschneiderte Lösungen für alle Ihre Transportbedürfnisse.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-secondary-600 mb-4">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-secondary-600">
                    <svg className="w-4 h-4 text-primary-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Brauchen Sie eine maßgeschneiderte Lösung?
            </h3>
            <p className="text-secondary-600 mb-6 max-w-2xl mx-auto">
              Kontaktieren Sie uns für ein persönliches Gespräch und erhalten Sie ein kostenloses, 
              unverbindliches Angebot für Ihre spezifischen Anforderungen.
            </p>
            <a href="#contact" className="btn-primary text-lg px-8 py-4">
              Jetzt Angebot anfordern
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
