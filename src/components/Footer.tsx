import React from 'react';
import { MapPin, Phone, Mail, Linkedin, Twitter, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <div className="text-2xl font-bold">
                <span className="text-white">Aurea</span>
                <span className="text-yellow-600"> Consulting</span>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Estrategia, innovación y confianza para hacer crecer tu negocio. 
              Más de 15 años transformando empresas con soluciones integrales 
              y resultados medibles.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-yellow-600" />
                <span className="text-gray-300">Av. Providencia 1234, Santiago, Chile</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-yellow-600" />
                <span className="text-gray-300">+56 2 2345 6789</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-yellow-600" />
                <span className="text-gray-300">contacto@aureaconsulting.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              {['Inicio', 'Servicios', 'Nosotros', 'Clientes', 'Blog', 'Contacto'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-300 hover:text-yellow-600 transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4">Nuestros Servicios</h3>
            <ul className="space-y-3">
              {[
                'Estrategia Empresarial',
                'Finanzas y Crecimiento',
                'Transformación Digital',
                'Gestión de Talento',
                'Consultoría Especializada'
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#servicios"
                    className="text-gray-300 hover:text-yellow-600 transition-colors duration-300"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
            <div className="text-gray-300 text-sm">
              © 2024 Aurea Consulting. Todos los derechos reservados.
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors duration-300"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 hover:bg-blue-400 rounded-full flex items-center justify-center transition-colors duration-300"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
              
              <button
                onClick={scrollToTop}
                className="w-10 h-10 bg-yellow-600 hover:bg-yellow-500 rounded-full flex items-center justify-center transition-colors duration-300"
              >
                <ArrowUp className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Additional Links */}
        <div className="flex flex-wrap justify-center gap-6 mt-6 pt-6 border-t border-gray-800">
          <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">
            Política de Privacidad
          </a>
          <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">
            Términos de Servicio
          </a>
          <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">
            Cookies
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;