import React from 'react';
import { Calendar, ArrowRight, Tag } from 'lucide-react';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: '5 Estrategias para acelerar el crecimiento empresarial en 2024',
      excerpt: 'Descubre las metodologías más efectivas para expandir tu negocio de manera sostenible y competitiva en el mercado actual.',
      category: 'Estrategia',
      date: '15 Mar 2024',
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg',
      author: 'Ana Rodríguez'
    },
    {
      id: 2,
      title: 'Transformación digital: Cómo modernizar tu empresa sin perder la esencia',
      excerpt: 'Aprende a implementar tecnologías disruptivas manteniendo los valores y cultura organizacional que caracterizan a tu empresa.',
      category: 'Innovación',
      date: '12 Mar 2024',
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg',
      author: 'Carlos Mendoza'
    },
    {
      id: 3,
      title: 'Optimización financiera: Maximiza la rentabilidad con gestión inteligente',
      excerpt: 'Técnicas avanzadas de gestión financiera que te permitirán optimizar recursos y aumentar la rentabilidad de tu organización.',
      category: 'Finanzas',
      date: '08 Mar 2024',
      image: 'https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg',
      author: 'María Torres'
    }
  ];

  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            Ideas y recursos para líderes empresariales
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Mantente al día con las últimas tendencias, estrategias y mejores prácticas 
            en el mundo empresarial.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {blogPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </div>
                  <div>Por {post.author}</div>
                </div>
                
                <h3 className="text-xl font-bold text-slate-800 mb-3 leading-tight group-hover:text-blue-600 transition-colors duration-300">
                  {post.title}
                </h3>
                
                <p className="text-slate-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                
                <button className="text-blue-600 hover:text-yellow-600 font-medium text-sm flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
                  Leer más
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Subscription */}
        <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto text-center">
          <div className="mb-6">
            <Tag className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-slate-800 mb-2">
              Suscríbete a nuestro newsletter
            </h3>
            <p className="text-slate-600">
              Recibe insights exclusivos, casos de estudio y las últimas tendencias 
              empresariales directamente en tu bandeja de entrada.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="tu@email.com"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300 whitespace-nowrap">
              Suscribirse
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;