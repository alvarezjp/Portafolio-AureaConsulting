import React, { useState } from 'react';
import { Briefcase, BarChart2, Lightbulb, Users, ArrowRight, X } from 'lucide-react';

const services = [
    {
        title: 'Estrategia Empresarial',
        description: 'Definimos el rumbo de tu negocio para alcanzar tus metas a largo plazo.',
        icon: <Briefcase className="w-10 h-10" />,
        features: [
            'Análisis de mercado y competencia',
            'Planificación estratégica',
            'Optimización de modelos de negocio'
        ],
        image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg',
        detailedDescription: 'Nuestro servicio de Estrategia Empresarial está diseñado para proporcionar una hoja de ruta clara para el crecimiento sostenible. Realizamos un análisis exhaustivo del entorno competitivo y de las capacidades internas de tu empresa para identificar oportunidades y amenazas. A partir de ahí, trabajamos contigo para formular una visión estratégica y un plan de acción concreto que alinee a toda la organización hacia objetivos comunes. Esto incluye la definición de KPIs, la asignación de recursos y el establecimiento de un marco de seguimiento para garantizar la ejecución exitosa de la estrategia.'
    },
    {
        title: 'Finanzas y Crecimiento',
        description: 'Aseguramos la salud financiera de tu empresa y potenciamos su crecimiento.',
        icon: <BarChart2 className="w-10 h-10" />,
        features: [
            'Asesoramiento en inversiones',
            'Gestión de capital y financiación',
            'Informes y proyecciones financieras'
        ],
        image: 'https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg',
        detailedDescription: 'Con nuestro servicio de Finanzas y Crecimiento, te ayudamos a fortalecer la base financiera de tu negocio. Ofrecemos asesoramiento experto en la gestión de flujos de caja, la optimización de la estructura de capital y la identificación de oportunidades de inversión. Nuestro objetivo es maximizar la rentabilidad y asegurar los recursos necesarios para financiar la expansión y los proyectos de innovación de tu empresa.'
    },
    {
        title: 'Innovación y Tecnología',
        description: 'Impulsamos la transformación digital y la adopción de nuevas tecnologías.',
        icon: <Lightbulb className="w-10 h-10" />,
        features: [
            'Auditoría tecnológica',
            'Implementación de software',
            'Estrategias de innovación'
        ],
        image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg',
        detailedDescription: 'La innovación es clave para la competitividad. Te ayudamos a navegar el paisaje tecnológico actual para implementar soluciones que generen un impacto real. Desde la automatización de procesos hasta la implementación de inteligencia artificial, nuestro equipo te guía en cada paso del camino para asegurar que tu empresa no solo se adapte, sino que lidere el cambio en tu sector.'
    },
    {
        title: 'Gestión y Talento',
        description: 'Optimizamos la estructura organizativa y el desarrollo del talento humano.',
        icon: <Users className="w-10 h-10" />,
        features: [
            'Diseño organizacional',
            'Programas de liderazgo',
            'Cultura y cambio organizacional'
        ],
        image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg',
        detailedDescription: 'El activo más importante de tu empresa es su gente. Nuestro servicio de Gestión y Talento se enfoca en crear una organización de alto rendimiento. Trabajamos en el diseño de estructuras ágiles, el desarrollo de líderes efectivos y la creación de una cultura que fomente el compromiso y la innovación. Atraer, retener y desarrollar al mejor talento es fundamental para el éxito a largo plazo.'
    }
];

const ServiceModal = ({ service, onClose }) => {
    if (!service) return null;

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 transition-opacity duration-300"
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-auto flex flex-col md:flex-row overflow-hidden transform transition-transform duration-300 scale-95 hover:scale-100"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="w-full md:w-1/2 h-64 md:h-auto">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover"/>
                </div>
                <div className="w-full md:w-1/2 p-8 relative flex flex-col">
                    <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                    <div className="text-blue-600 mb-3">
                        {React.cloneElement(service.icon, { className: "w-12 h-12" })}
                    </div>
                    <h2 className="text-3xl font-bold text-slate-800 mb-4">{service.title}</h2>
                    <p className="text-slate-600 leading-relaxed mb-6 flex-grow">{service.detailedDescription}</p>
                    <a href="#contacto" onClick={onClose} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300 self-start">
                        Me interesa
                    </a>
                </div>
            </div>
        </div>
    );
};

const Services = () => {
    const [selectedService, setSelectedService] = useState(null);

    return (
        <section id="servicios" className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">
                        Nuestros Servicios
                    </h2>
                    <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-800 sm:text-4xl">
                        Soluciones a la medida de tu negocio
                    </p>
                    <p className="mt-4 max-w-2xl text-xl text-slate-600 mx-auto">
                        Explora cómo nuestras áreas de especialización pueden ayudar a tu empresa a navegar los desafíos del mercado actual.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group flex flex-col"
                        >
                            <div className="flex-grow">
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
                            </div>
                            <button 
                                onClick={() => setSelectedService(service)}
                                className="text-blue-600 hover:text-yellow-600 font-medium text-sm flex items-center gap-2 group-hover:gap-3 transition-all duration-300 mt-auto pt-4 border-t border-slate-100">
                                Saber más
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-16">
                    <div className="bg-white rounded-2xl p-8 shadow-lg max-w-3xl mx-auto">
                        <h3 className="text-2xl font-bold text-slate-800 mb-4">
                            ¿Necesitas una solución personalizada?
                        </h3>
                        <p className="text-slate-600 mb-6">
                            Cada empresa es única. Diseñamos estrategias a medida que se adaptan
                            perfectamente a tus objetivos y desafíos específicos.
                        </p>
                        <a href="#contacto" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-300">
                            Solicitar consulta gratuita
                        </a>
                    </div>
                </div>
            </div>
            <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />
        </section>
    );
};

export default Services;
