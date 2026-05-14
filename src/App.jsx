import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Faculty from './components/Faculty';
import Courses from './components/Courses';
import Results from './components/Results';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import AdmissionForm from './components/AdmissionForm';
import WhatsAppCTA from './components/WhatsAppCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

function App() {
  return (
    <div className="min-h-screen bg-navy-950 font-dm">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Faculty />
        <Courses />
        <Results />
        <Gallery />
        <Testimonials />
        <AdmissionForm />
        <WhatsAppCTA />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}

export default App;
