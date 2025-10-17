import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Ana Torres',
      position: 'CEO',
      company: 'Innovate Solutions',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?w=200&h=200&fit=crop&crop=face',
      quote: 'Gracias a Aurea Consulting logramos crecer un 40% en solo 12 meses. Su enfoque estratégico y conocimiento del mercado marcó la diferencia en nuestra transformación empresarial.',
      rating: 5
    },
    {
      id: 2,
      name: 'Carlos Mendoza',
      position: 'Director Financiero',
      company: 'Global Ventures',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?w=200&h=200&fit=crop&crop=face',
      quote: 'El equipo de Aurea nos ayudó a reestructurar nuestras finanzas y optimizar nuestros procesos. Los resultados superaron nuestras expectativas más ambiciosas.',
      rating: 5
    },
    {
      id: 3,
      name: 'María Elena Rodríguez',
      position: 'Directora de Operaciones',
      company: 'FutureTech Corp',
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?w=200&h=200&fit=crop&crop=face',
      quote: 'La transformación digital que implementaron cambió completamente nuestra operación. Ahora somos más eficientes, productivos y competitivos en el mercado.',
      rating: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="clientes" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Nuestros clientes son nuestro mayor aval. Sus testimonios reflejan el compromiso 
            y la excelencia que caracteriza nuestro trabajo.
          </p>
        </div>

        {/* Testimonial Slider */}
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0">
                  <div className="bg-white rounded-2xl p-8 lg:p-12 mx-4">
                    <div className="flex items-start gap-4 mb-6">
                      <Quote className="w-8 h-8 text-yellow-600 flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <div className="flex items-center gap-1 mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                          ))}
                        </div>
                        <p className="text-lg lg:text-xl text-slate-700 leading-relaxed mb-6">
                          "{testimonial.quote}"
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div>
                        <div className="font-bold text-slate-800 text-lg">
                          {testimonial.name}
                        </div>
                        <div className="text-slate-600">
                          {testimonial.position}
                        </div>
                        <div className="text-blue-600 font-medium">
                          {testimonial.company}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors duration-300"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors duration-300"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index === currentSlide ? 'bg-yellow-600' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;