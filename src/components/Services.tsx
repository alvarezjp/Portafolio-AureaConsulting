import React from 'react';
import { TrendingUp, DollarSign, Zap, Users, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Estrategia Empresarial',
      description: 'Diseñamos planes estratégicos que posicionan tu empresa para el crecimiento sostenible y competitivo.',
      features: ['Análisis de mercado', 'Planificación estratégica', 'Optimización de procesos']
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: 'Finanzas y Crecimiento',
      description: 'Optimizamos tu estructura financiera para maximizar rentabilidad y acelerar el crecimiento.',
      features: ['Análisis financiero', 'Gestión de capital', 'Proyecciones de crecimiento']
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Transformación Digital',
      description: 'Modernizamos tus procesos e integramos tecnología para aumentar la eficiencia operativa.',
      features: ['Digitalización', 'Automatización', 'Innovación tecnológica']
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Gestión de Talento',
      description: 'Desarrollamos estrategias de talento humano que impulsan el rendimiento y la cultura organizacional.',
      features: ['Desarrollo organizacional', 'Gestión del cambio', 'Liderazgo estratégico']
    }
  ];

  return (
    <section id="servicios" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Transformamos ideas en estrategias sólidas que generan resultados medibles 
            y sostenibles para tu organización.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <div className="text-blue-600 mb-4 group-hover:text-yellow-600 transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="text-sm text-slate-500 flex items-center">
                    <div className="w-1.5 h-1.5 bg-yellow-600 rounded-full mr-2"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="text-blue-600 hover:text-yellow-600 font-medium text-sm flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
                Saber más
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-800 mb-4">
              ¿Necesitas una solución personalizada?
            </h3>
            <p className="text-slate-600 mb-6">
              Cada empresa es única. Diseñamos estrategias a medida que se adaptan 
              perfectamente a tus objetivos y desafíos específicos.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-300">
              Solicitar consulta gratuita
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;