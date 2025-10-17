import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import TrustSection from './components/TrustSection';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <About />
      <TrustSection />
      <Testimonials />
      <CTA />
      <Blog />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;