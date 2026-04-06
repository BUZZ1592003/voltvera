import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-volt-dark/95 backdrop-blur-md pb-3 pt-3 shadow-lg' : 'bg-transparent pt-6 pb-2'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-volt-accent flex items-center justify-center">
            <span className="text-white font-bold text-xl">V</span>
          </div>
          <span className={`font-bold text-2xl tracking-tighter ${isScrolled ? 'text-white' : 'text-volt-dark'}`}>VOLTVERA</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          <a href="#about" className={`font-medium hover:text-volt-accent transition-colors ${isScrolled ? 'text-slate-200' : 'text-slate-600'}`}>Eco-Mission</a>
          <a href="#products" className={`font-medium hover:text-volt-accent transition-colors ${isScrolled ? 'text-slate-200' : 'text-slate-600'}`}>Innovations</a>
          <a href="#rewards" className={`font-medium hover:text-volt-accent transition-colors ${isScrolled ? 'text-slate-200' : 'text-slate-600'}`}>Rewards</a>
          <button className={`p-2 rounded-full hover:bg-white/10 transition-colors ${isScrolled ? 'text-white' : 'text-volt-dark'}`}>
            <ShoppingCart size={20} />
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} className={isScrolled ? 'text-white' : 'text-volt-dark'} /> : <Menu size={24} className={isScrolled ? 'text-white' : 'text-volt-dark'} />}
        </button>
      </div>
      
      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-volt-dark absolute top-full left-0 w-full p-6 flex flex-col gap-4 shadow-xl">
          <a href="#about" className="text-white font-medium pl-2 border-l-2 border-volt-accent">Eco-Mission</a>
          <a href="#products" className="text-white font-medium pl-2 border-l-2 border-transparent">Innovations</a>
          <a href="#rewards" className="text-white font-medium pl-2 border-l-2 border-transparent">Rewards</a>
        </div>
      )}
    </header>
  );
};

export default Header;
