const About = () => {
  return (
    <section id="nosotros" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Quiénes Somos</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Conoce nuestra historia y nuestro equipo
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            Somos un equipo de profesionales apasionados por la tecnología y la innovación, dedicados a ofrecer soluciones que transforman negocios y potencian el crecimiento.
          </p>
        </div>

        <div className="mt-10">
          <div className="flex flex-col md:flex-row md:space-x-10">
            <div className="md:w-1/2">
                <img className="h-full w-full object-cover rounded-lg shadow-xl" src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg" alt="Equipo de trabajo"/>
            </div>
            <div className="md:w-1/2 mt-8 md:mt-0">
                <h3 className="text-2xl font-bold text-gray-900">Nuestra Misión</h3>
                <p className="mt-4 text-gray-600">
                    Nuestra misión es ayudar a las empresas a alcanzar su máximo potencial a través de la implementación de estrategias y tecnologías innovadoras. Nos comprometemos con la excelencia y la satisfacción de nuestros clientes.
                </p>
                <h3 className="mt-8 text-2xl font-bold text-gray-900">Nuestros Valores</h3>
                <ul className="mt-4 space-y-2 text-gray-600">
                    <li><span className="font-bold">Innovación:</span> Buscamos constantemente nuevas y mejores formas de hacer las cosas.</li>
                    <li><span className="font-bold">Compromiso:</span> Nos dedicamos por completo a los proyectos de nuestros clientes.</li>
                    <li><span className="font-bold">Integridad:</span> Actuamos con honestidad y transparencia en todo lo que hacemos.</li>
                    <li><span className="font-bold">Colaboración:</span> Creemos en el poder del trabajo en equipo.</li>
                </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
