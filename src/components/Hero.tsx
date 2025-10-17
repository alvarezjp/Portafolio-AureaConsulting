import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg"
          alt="Equipo profesional en reunión"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-yellow-600/20 text-yellow-400 text-sm font-medium mb-6">
            <CheckCircle className="w-4 h-4 mr-2" />
            +200 empresas confían en nosotros
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Impulsamos tu negocio{' '}
            <span className="text-yellow-400">hacia el futuro</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed">
            Estrategia, innovación y confianza para hacer crecer tu negocio. 
            Consultoría estratégica en finanzas, innovación y gestión empresarial.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl">
              Habla con un consultor
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 rounded-lg font-medium transition-all duration-300">
              Ver nuestros casos de éxito
            </button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-gray-600">
            <div>
              <div className="text-2xl font-bold text-yellow-400">15+</div>
              <div className="text-gray-300 text-sm">Años de experiencia</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-400">200+</div>
              <div className="text-gray-300 text-sm">Clientes satisfechos</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-400">95%</div>
              <div className="text-gray-300 text-sm">Tasa de éxito</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;