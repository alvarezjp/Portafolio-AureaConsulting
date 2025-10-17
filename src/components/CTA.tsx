import React from 'react';
import { ArrowRight, Phone, Mail } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            ¿Listo para transformar tu negocio?
          </h2>
          <p className="text-lg lg:text-xl text-blue-100 mb-8 leading-relaxed">
            Conversemos sobre cómo podemos ayudarte a crecer. Solicita una asesoría gratuita 
            y descubre el potencial de tu empresa.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="bg-yellow-600 hover:bg-yellow-500 text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl">
              <Phone className="w-5 h-5" />
              Agendar consulta gratuita
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-700 px-8 py-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2">
              <Mail className="w-5 h-5" />
              Enviar mensaje
            </button>
          </div>

          {/* Contact Info */}
          <div className="grid sm:grid-cols-3 gap-8 text-center border-t border-blue-400/30 pt-12">
            <div>
              <div className="text-yellow-400 font-bold text-lg mb-2">Llámanos</div>
              <div className="text-blue-100">+56 2 2345 6789</div>
            </div>
            <div>
              <div className="text-yellow-400 font-bold text-lg mb-2">Escríbenos</div>
              <div className="text-blue-100">contacto@aureaconsulting.com</div>
            </div>
            <div>
              <div className="text-yellow-400 font-bold text-lg mb-2">Respuesta</div>
              <div className="text-blue-100">En menos de 24 horas</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;