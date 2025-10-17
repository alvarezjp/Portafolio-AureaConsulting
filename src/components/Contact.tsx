import React, { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import SuccessModal from './SuccessModal'; // Importar el modal

const Contact = () => {
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); // Previene el comportamiento por defecto del formulario
    // Aquí iría la lógica para enviar los datos a un backend
    setShowModal(true); // Muestra el modal
    e.target.reset(); // Resetea los campos del formulario
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <section id="contacto" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900">Ponte en Contacto</h2>
          <p className="mt-4 text-lg text-gray-600">Siempre estamos listos para escuchar tus ideas. Hablemos.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="grid md:grid-cols-2">
            {/* Contact Info Side */}
            <div className="p-8 lg:p-12 bg-blue-700 text-white">
              <h3 className="text-3xl font-bold mb-6">Información de Contacto</h3>
              <p className="mb-8 text-blue-100">Rellena el formulario y nuestro equipo se pondrá en contacto contigo en menos de 24 horas.</p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Phone className="w-6 h-6 text-yellow-400" />
                  <span className="text-lg">+56 2 2345 6789</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail className="w-6 h-6 text-yellow-400" />
                  <span className="text-lg">contacto@aureaconsulting.com</span>
                </div>
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-yellow-400 mt-1" />
                  <span className="text-lg">Av. Providencia 222, Providencia, Santiago, Chile</span>
                </div>
              </div>

              <div className="mt-10 h-64 rounded-lg overflow-hidden">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d621.5413044146226!2d-70.63167148684269!3d-33.43626248399602!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662c5848d6f6093%3A0x8dae8ed3e69bf07b!2sAv.%20Providencia%20222%2C%20Providencia%2C%20Regi%C3%B3n%20Metropolitana!5e0!3m2!1ses-419!2scl!4v1760722356273!5m2!1ses-419!2scl"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa de la ubicación de Aurea Consulting"
                ></iframe>
              </div>
            </div>

            {/* Form Side */}
            <div className="p-8 lg:p-12">
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
                    <input required type="text" id="firstName" placeholder="Juan" className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 transition" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">Apellido</label>
                    <input required type="text" id="lastName" placeholder="Pérez" className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 transition" />
                  </div>
                </div>
                <div className="mb-6">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Correo Electrónico</label>
                  <input required type="email" id="email" placeholder="juan.perez@email.com" className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 transition" />
                </div>
                <div className="mb-6">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">¿Cómo podemos ayudarte?</label>
                  <textarea required id="message" rows={5} placeholder="Describe tu proyecto o consulta..." className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 transition"></textarea>
                </div>
                <button type="submit" className="w-full bg-yellow-600 text-white py-4 px-6 rounded-lg hover:bg-yellow-700 transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  Enviar Mensaje
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      {showModal && <SuccessModal onClose={handleCloseModal} />}
    </section>
  );
};

export default Contact;
