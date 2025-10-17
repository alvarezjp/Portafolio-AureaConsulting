import React from 'react';
import { CheckCircle, X } from 'lucide-react';

const SuccessModal = ({ onClose }) => {

  React.useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 animate-fade-in"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-auto text-center p-8 transform transition-all duration-300 scale-95 hover:scale-100"
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-transform duration-300 hover:scale-125"
          aria-label="Cerrar"
        >
          <X className="w-7 h-7" />
        </button>
        <div className="mx-auto mb-6 bg-green-100 rounded-full w-20 h-20 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">¡Mensaje Enviado!</h2>
        <p className="text-gray-600 text-lg">
          Hemos recibido tu consulta y estamos emocionados por conectar contigo. Un miembro de nuestro equipo se pondrá en contacto a la brevedad.
        </p>
        <button 
          onClick={onClose}
          className="mt-8 w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-all duration-300 font-semibold text-lg shadow-md hover:shadow-lg"
        >
          Entendido
        </button>
      </div>
    </div>
  );
};

export default SuccessModal;
