import React from 'react';

const TrustSection = () => {
    const clients = [
        { name: 'Innovatech', logo: <img src="/logos/logo1.png" alt="Innovatech" className="w-24 h-auto transition-all duration-300 grayscale hover:grayscale-0" /> },
        { name: 'QuantumLeap', logo: <img src="/logos/logo2.png" alt="QuantumLeap" className="w-24 h-auto transition-all duration-300 grayscale hover:grayscale-0" /> },
        { name: 'NexusCorp', logo: <img src="/logos/logo3.png" alt="NexusCorp" className="w-24 h-auto transition-all duration-300 grayscale hover:grayscale-0" /> },
        { name: 'ApexIndustries', logo: <img src="/logos/logo4.png" alt="ApexIndustries" className="w-24 h-auto transition-all duration-300 grayscale hover:grayscale-0" /> },
        { name: 'StellarSolutions', logo: <img src="/logos/logo5.png" alt="StellarSolutions" className="w-24 h-auto transition-all duration-300 grayscale hover:grayscale-0" /> },
        { name: 'ZenithEnterprises', logo: <img src="/logos/logo6.png" alt="ZenithEnterprises" className="w-24 h-auto transition-all duration-300 grayscale hover:grayscale-0" /> },
    ];

    const stats = [
        { value: '15+', label: 'Años de experiencia' },
        { value: '95%', label: 'Tasa de éxito en proyectos' },
        { value: '200+', label: 'Clientes globales satisfechos' },
        { value: '50M+', label: 'En ahorros generados' }
    ];

    return (
        <section id='clientes' className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Trust Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-800 mb-4">
                        Empresas que confían en nosotros
                    </h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        Más de 200 empresas han elegido Aurea Consulting para impulsar su crecimiento y transformación empresarial.
                    </p>
                </div>

                {/* Client Logos */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-20">
                    {clients.map((client, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-all duration-300"
                            title={client.name}
                        >
                            {client.logo}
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
            </div>
        </section>
    );
};

export default TrustSection;
