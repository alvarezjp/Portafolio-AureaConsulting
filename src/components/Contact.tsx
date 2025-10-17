import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
    acceptPolicy: false
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simular envío del formulario
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitted(true);
    setIsSubmitting(false);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: '',
        acceptPolicy: false
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Teléfono',
      details: ['+56 2 2345 6789', '+56 9 8765 4321'],
      action: 'tel:+56223456789'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      details: ['contacto@aureaconsulting.com', 'info@aureaconsulting.com'],
      action: 'mailto:contacto@aureaconsulting.com'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Oficina Principal',
      details: ['Av. Providencia 1234, Piso 15', 'Providencia, Santiago, Chile'],
      action: '#'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Horarios de Atención',
      details: ['Lunes a Viernes: 9:00 - 18:00', 'Sábados: 9:00 - 13:00'],
      action: '#'
    }
  ];

  const services = [
    'Estrategia Empresarial',
    'Finanzas y Crecimiento',
    'Transformación Digital',
    'Gestión de Talento',
    'Consultoría Especializada',
    'Otro'
  ];

  if (isSubmitted) {
    return (
      <section id="contacto" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-green-50 rounded-2xl p-12">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-slate-800 mb-4">
                ¡Mensaje enviado exitosamente!
              </h2>
              <p className="text-lg text-slate-600 mb-6">
                Gracias por contactarnos. Nuestro equipo revisará tu consulta y te responderá 
                en un plazo máximo de 24 horas.
              </p>
              <div className="text-sm text-slate-500">
                Serás redirigido automáticamente en unos segundos...
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            Estamos listos para escuchar tu proyecto
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Conversemos sobre cómo podemos ayudarte a crecer. Solicita una asesoría gratuita 
            y descubre el potencial de tu empresa.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">
              Solicita tu consulta gratuita
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
                    placeholder="Tu nombre completo"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                    Email corporativo *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
                    placeholder="tu@empresa.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
                    placeholder="+56 9 1234 5678"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-slate-700 mb-2">
                    Empresa
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
                    placeholder="Nombre de tu empresa"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-2">
                  Servicio de interés
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
                >
                  <option value="">Selecciona un servicio</option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                  Mensaje *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 resize-none"
                  placeholder="Cuéntanos sobre tu proyecto o desafío empresarial..."
                />
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="acceptPolicy"
                  name="acceptPolicy"
                  required
                  checked={formData.acceptPolicy}
                  onChange={handleInputChange}
                  className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="acceptPolicy" className="text-sm text-slate-600">
                  Acepto la{' '}
                  <a href="#" className="text-blue-600 hover:text-blue-700 underline">
                    política de privacidad
                  </a>{' '}
                  y autorizo el tratamiento de mis datos personales para fines comerciales.
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Enviar consulta
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-6">
                Información de contacto
              </h3>
              <p className="text-slate-600 mb-8">
                Nuestro equipo está disponible para atenderte. Contáctanos por el medio 
                que prefieras y te responderemos a la brevedad.
              </p>
            </div>

            <div className="grid gap-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-200 transition-colors duration-300">
                  <div className="text-blue-600 mt-1">
                    {info.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-800 mb-1">
                      {info.title}
                    </h4>
                    {info.details.map((detail, idx) => (
                      <div key={idx} className="text-slate-600">
                        {info.action.startsWith('tel:') || info.action.startsWith('mailto:') ? (
                          <a 
                            href={info.action} 
                            className="hover:text-blue-600 transition-colors duration-300"
                          >
                            {detail}
                          </a>
                        ) : (
                          detail
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
              <div className="text-center text-slate-500">
                <MapPin className="w-12 h-12 mx-auto mb-2" />
                <div className="font-medium">Mapa de ubicación</div>
                <div className="text-sm">Av. Providencia 1234, Santiago</div>
              </div>
            </div>

            {/* Quick Response Promise */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="w-5 h-5 text-yellow-600" />
                <span className="font-bold text-slate-800">Respuesta garantizada</span>
              </div>
              <p className="text-slate-600 text-sm">
                Nos comprometemos a responder todas las consultas en un plazo máximo de 24 horas hábiles.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;