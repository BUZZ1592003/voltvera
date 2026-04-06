import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Products from './components/Products';
import Features from './components/Features';
import Footer from './components/Footer';

function App() {
  return (
    <div className='min-h-screen bg-volt-light text-slate-800 font-sans selection:bg-volt-accent selection:text-white'>
      <Header />
      <main>
        <Hero />
        <Products />
        <Features />
      </main>
      <Footer />
    </div>
  );
}

export default App;
