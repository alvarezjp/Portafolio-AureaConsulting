
import React from 'react';
import { X } from 'lucide-react';

const BlogPost = ({ post, onClose }) => {
  if (!post) return null;

  // Previene que el scroll del fondo afecte la página
  React.useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div 
      onClick={onClose} 
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50 animate-fade-in"
    >
      <div 
        onClick={(e) => e.stopPropagation()} 
        className="bg-white rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto relative"
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 z-10 transition-transform duration-300 hover:scale-110"
          aria-label="Cerrar"
        >
          <X className="w-8 h-8" />
        </button>
        <img src={post.image} alt={post.title} className="w-full h-64 object-cover rounded-t-lg" />
        <div className="p-8 lg:p-12">
          <div className="text-sm text-gray-500 mb-2">{post.date} - {post.author}</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">{post.title}</h2>
          <div className="text-gray-700 space-y-6 leading-relaxed">
            {post.fullContent.split('\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;
