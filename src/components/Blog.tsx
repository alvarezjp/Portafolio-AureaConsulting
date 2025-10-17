import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import BlogPost from './BlogPost'; // Importar el nuevo componente

const Blog = () => {
    const blogPosts = [
        {
            id: 1,
            title: 'Transformación Digital: La Guía Definitiva',
            date: 'Julio 22, 2024',
            excerpt: 'Descubre los pasos clave para una transformación digital exitosa y cómo puede revolucionar tu negocio desde cero.',
            image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            author: 'Equipo Aurea',
            fullContent: `La transformación digital es más que una simple actualización tecnológica; es un cambio cultural fundamental en la forma en que una organización opera y entrega valor a sus clientes. \n\nEn esta guía, exploramos las tres fases cruciales: 1) Evaluación y Estrategia: Definir objetivos claros y auditar tus capacidades actuales. 2) Implementación Tecnológica y de Procesos: Adoptar las herramientas adecuadas y rediseñar flujos de trabajo. 3) Cultura y Optimización Continua: Fomentar una mentalidad de crecimiento y utilizar datos para la toma de decisiones.`
        },
        {
            id: 2,
            title: 'Optimización de Procesos: Menos Costos, Más Eficiencia',
            date: 'Julio 15, 2024',
            excerpt: 'Aprende a identificar cuellos de botella y a implementar estrategias de optimización que impulsarán tu productividad.',
            image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            author: 'Equipo Aurea',
            fullContent: `La optimización de procesos de negocio (BPO) es una disciplina continua que busca mejorar la eficiencia y efectividad. El primer paso es mapear el proceso actual para visualizar cada etapa. \n\nLuego, se deben analizar los puntos débiles, como redundancias o cuellos de botella. Utilizamos metodologías como Lean y Six Sigma para eliminar desperdicios y reducir la variabilidad. La automatización de tareas repetitivas (RPA) es a menudo un resultado clave, liberando a los empleados para que se concentren en tareas de mayor valor.`
        },
        {
            id: 3,
            title: 'Liderazgo en la Era Digital: Habilidades para el Futuro',
            date: 'Julio 5, 2024',
            excerpt: 'El liderazgo ha cambiado. Conoce las competencias esenciales que todo líder debe desarrollar para guiar a su equipo hacia el éxito.',
            image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            author: 'Equipo Aurea',
            fullContent: `El liderazgo moderno requiere un equilibrio entre la inteligencia emocional y la fluidez digital. Los líderes del futuro deben ser ágiles, capaces de tomar decisiones basadas en datos y, sobre todo, empáticos.\n\nLas habilidades clave incluyen: 1) Comunicación Transparente: Mantener a los equipos informados y alineados. 2) Adaptabilidad: Abrazar el cambio y pivotar rápidamente. 3) Empoderamiento: Confiar en los equipos y darles autonomía. 4) Visión Estratégica: Entender cómo la tecnología puede servir a los objetivos del negocio a largo plazo.`
        }
    ];

    const [selectedPost, setSelectedPost] = useState(null);

    const handleOpenPost = (post) => {
        setSelectedPost(post);
    };

    const handleClosePost = () => {
        setSelectedPost(null);
    };

    return (
        <section id="blog" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-extrabold text-gray-900">Nuestro Blog</h2>
                    <p className="mt-4 text-lg text-gray-600">Mantente al día con las últimas tendencias y consejos de la industria.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post) => (
                        <div key={post.id} className="bg-gray-50 rounded-lg shadow-md overflow-hidden flex flex-col">
                            <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
                            <div className="p-6 flex flex-col flex-grow">
                                <div className="flex-grow">
                                    <div className="text-sm text-gray-500 mb-2">{post.date} - {post.author}</div>
                                    <h3 className="text-xl font-bold text-gray-800 mb-3">{post.title}</h3>
                                    <p className="text-gray-600 mb-4">{post.excerpt}</p>
                                </div>
                                <button onClick={() => handleOpenPost(post)} className="mt-auto text-blue-600 hover:text-blue-800 font-semibold flex items-center">
                                    Leer más <ArrowRight className="w-4 h-4 ml-2" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            {selectedPost && <BlogPost post={selectedPost} onClose={handleClosePost} />}

        </section>
    );
};

export default Blog;
