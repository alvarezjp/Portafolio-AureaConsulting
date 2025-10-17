
import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
    const testimonials = [
        {
            id: 1,
            name: 'Ana Torres',
            position: 'CEO',
            company: 'Momentum Corp',
            image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?w=200&h=200&fit=crop&crop=face',
            quote: 'Gracias a Aurea Consulting logramos crecer un 40% en solo 12 meses. Su enfoque estratégico y conocimiento del mercado marcó la diferencia en nuestra transformación empresarial.',
            rating: 5
        },
        {
            id: 2,
            name: 'Carlos Mendoza',
            position: 'Director Financiero',
            company: 'Quantum Dynamics',
            image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?w=200&h=200&fit=crop&crop=face',
            quote: 'El equipo de Aurea nos ayudó a reestructurar nuestras finanzas y optimizar nuestros procesos. Los resultados superaron nuestras expectativas más ambiciosas.',
            rating: 5
        },
        {
            id: 3,
            name: 'María Elena Rodríguez',
            position: 'Directora de Operaciones',
            company: 'Starlight S.A',
            image: 'https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?w=200&h=200&fit=crop&crop=face',
            quote: 'La implementación del nuevo sistema de gestión fue impecable. El equipo de Aurea demostró un profesionalismo y una dedicación excepcionales.',
            rating: 5
        }
    ];

    return (
        <section id="testimonials" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold text-gray-900">Testimonios de Clientes</h2>
                    <p className="mt-4 text-lg text-gray-600">Lo que nuestros clientes dicen sobre nosotros</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial) => (
                        <div key={testimonial.id} className="bg-white rounded-lg shadow-lg p-8 flex flex-col">
                            <div className="flex-grow">
                                <p className="text-gray-600 italic mb-6">"{testimonial.quote}"</p>
                            </div>
                            <div className="flex items-center mt-auto">
                                <img className="w-12 h-12 rounded-full mr-4 object-cover" src={testimonial.image} alt={testimonial.name} />
                                <div>
                                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                                    <p className="text-sm text-gray-500">{testimonial.position}, {testimonial.company}</p>
                                    <div className="flex mt-1">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
