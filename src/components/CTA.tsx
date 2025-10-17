import React from 'react';
import { Phone, Mail, ArrowRight } from 'lucide-react';

const CTA = () => {
  return (
    <section className="bg-blue-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-20 text-center">
          <h2 className="text-4xl font-extrabold mb-4">
            ¿Listo para llevar tu empresa al siguiente nivel?
          </h2>
          <p className="text-blue-200 text-lg mb-10 max-w-3xl mx-auto">
            Descubre cómo nuestras soluciones personalizadas pueden impulsar tu crecimiento.
            No esperes más para transformar tu negocio.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="https://wa.me/56223456789"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-yellow-600 hover:bg-yellow-500 text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
            >
              <Phone className="w-5 h-5" />
              Agendar consulta gratuita
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#contacto"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-700 px-8 py-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              Enviar mensaje
            </a>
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
