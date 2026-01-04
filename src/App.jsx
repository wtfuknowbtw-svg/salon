import React from 'react';
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import About from './components/sections/About';
import Gallery from './components/sections/Gallery';
import Pricing from './components/sections/Pricing';
import Team from './components/sections/Team';
import Testimonials from './components/sections/Testimonials';
import Booking from './components/sections/Booking';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';

function App() {
  return (
    <div className="font-sans antialiased text-charcoal bg-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Gallery />
        <Pricing />
        <Team />
        <Testimonials />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
