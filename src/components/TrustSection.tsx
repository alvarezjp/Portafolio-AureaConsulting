import React from 'react';

const TrustSection = () => {
  const clients = [
    { name: 'TechCorp', logo: 'TC' },
    { name: 'InnovateLab', logo: 'IL' },
    { name: 'GlobalVentures', logo: 'GV' },
    { name: 'FutureScape', logo: 'FS' },
    { name: 'NextGen Solutions', logo: 'NS' },
    { name: 'Quantum Industries', logo: 'QI' }
  ];

  const stats = [
    { value: '200+', label: 'Proyectos exitosos' },
    { value: '15', label: 'Años de experiencia' },
    { value: '95%', label: 'Satisfacción del cliente' },
    { value: '45%', label: 'Crecimiento promedio' }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            Empresas que confían en nosotros
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Más de 200 empresas han elegido Aurea Consulting para impulsar su crecimiento 
            y transformación empresarial.
          </p>
        </div>

        {/* Client Logos */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-20">
          {clients.map((client, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-300"
            >
              <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">{client.logo}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {stat.value}
              </div>
              <div className="text-slate-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Success Story */}
        <div className="mt-20 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 lg:p-12 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Caso de Éxito Destacado
            </h3>
            <p className="text-lg lg:text-xl mb-8 opacity-90">
              "Trabajar con Aurea Consulting transformó completamente nuestra empresa. 
              En 12 meses logramos reducir costos en un 30% y aumentar nuestra eficiencia operativa en un 45%."
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <img
                src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?w=200&h=200&fit=crop&crop=face"
                alt="José Martínez"
                className="w-16 h-16 rounded-full object-cover border-2 border-white/30"
              />
              <div className="text-center sm:text-left">
                <div className="font-bold">José Martínez</div>
                <div className="opacity-80">CEO, TechCorp Industries</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;