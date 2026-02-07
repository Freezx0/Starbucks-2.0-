import React from 'react';
import Header from './sections/Header';
import Hero from './sections/Hero';
import Features from './sections/Features';
import About from './sections/About';
import Products from './sections/Products';
import Events from './sections/Events';
import Contacts from './sections/Contacts';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-dark text-white font-sans selection:bg-brand-green selection:text-white">
      <Header />
      <main>
        <Hero />
        <Features />
        <About />
        <Products />
        <Events />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}

export default App;