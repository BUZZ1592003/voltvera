import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-volt-dark text-slate-300 pt-24 pb-12 border-t-8 border-volt-accent">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-volt-accent flex items-center justify-center">
              <span className="text-white font-bold text-2xl">V</span>
            </div>
            <span className="font-bold text-3xl text-white tracking-tighter">VOLTVERA</span>
          </div>
          <p className="text-slate-400 mb-8 leading-relaxed">
            Enable Sustainability With Every Volt. Shop eco-friendly electronics and smart technology for a sustainable future.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-sm tracking-wide text-white hover:bg-volt-accent transition-colors">FB</a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-sm tracking-wide text-white hover:bg-volt-accent transition-colors">X</a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-sm tracking-wide text-white hover:bg-volt-accent transition-colors">IG</a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-sm tracking-wide text-white hover:bg-volt-accent transition-colors">YT</a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6">Explore</h4>
          <ul className="space-y-4">
            <li><a href="#" className="hover:text-volt-accent transition-colors">Home</a></li>
            <li><a href="#" className="hover:text-volt-accent transition-colors">Innovations</a></li>
            <li><a href="#" className="hover:text-volt-accent transition-colors">Mission & Vision</a></li>
            <li><a href="#" className="hover:text-volt-accent transition-colors">Franchise Program</a></li>
            <li><a href="#" className="hover:text-volt-accent transition-colors">Contact Us</a></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6">Categories</h4>
          <ul className="space-y-4">
            <li><a href="#" className="hover:text-volt-accent transition-colors">Smart TVs</a></li>
            <li><a href="#" className="hover:text-volt-accent transition-colors">Eco-Fans</a></li>
            <li><a href="#" className="hover:text-volt-accent transition-colors">Water Purifiers</a></li>
            <li><a href="#" className="hover:text-volt-accent transition-colors">Smart Home Hubs</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6">Get in Touch</h4>
          <ul className="space-y-6 flex flex-col">
            <li className="flex gap-4 items-start">
              <MapPin className="text-volt-accent shrink-0 mt-1" size={20} />
              <span className="leading-relaxed">Medha Tower, 15, Grand Trunk Road, Navneet Nagar, Ambala, Haryana 134003</span>
            </li>
            <li className="flex gap-4 items-center">
              <Phone className="text-volt-accent shrink-0" size={20} />
              <span>+91 99963 56665</span>
            </li>
            <li className="flex gap-4 items-center">
              <Mail className="text-volt-accent shrink-0" size={20} />
              <span>info@voltverashop.com</span>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-500 text-sm">© 2026 VoltVera. Empowering a Greener Earth.</p>
        <p className="text-slate-500 text-sm">Made with 💚 by Codsphere (Redesign)</p>
      </div>
    </footer>
  );
};

export default Footer;