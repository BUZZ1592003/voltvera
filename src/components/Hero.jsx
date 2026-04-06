import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Zap, ShieldCheck } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-volt-light pt-24 md:pt-28">
      <div className="absolute inset-0 bg-gradient-to-br from-volt-light to-lime-100 opacity-90"></div>
      
      {/* Abstract Shapes */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-volt-secondary/30 rounded-full blur-3xl rounded-full mix-blend-multiply animate-pulse"></div>
      <div className="absolute top-1/2 -left-32 w-80 h-80 bg-lime-300/30 rounded-full blur-3xl mix-blend-multiply delay-1000 animate-pulse"></div>
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10 py-12 md:py-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lime-100/90 text-lime-800 font-semibold text-sm mb-6 shadow-sm border border-lime-200">
            <Leaf size={16} /> Eco-Friendly Architecture
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-volt-dark leading-tight tracking-tight mb-6">
            Future-Ready <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-volt-accent to-volt-secondary">Smart Homes</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
            Empowering your life with sustainable, intelligent electronics. Transform the way you live while protecting the planet. 
          </p>
          
          <div className="flex flex-wrap gap-4 items-center">
            <button className="px-8 py-4 bg-volt-dark text-white rounded-full font-semibold flex items-center gap-2 hover:bg-slate-800 transition-all hover:-translate-y-1 shadow-lg group">
              Explore Innovations
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white text-volt-dark border border-slate-200 rounded-full font-semibold hover:border-volt-accent hover:text-volt-accent transition-all shadow-sm">
              Our Vision
            </button>
          </div>
          
          {/* Trust badges */}
          <div className="mt-12 pt-8 border-t border-slate-200 flex flex-wrap gap-8">
            <div className="flex items-center gap-2 text-slate-500 font-medium">
              <Zap size={20} className="text-volt-accent" /> 10k+ Customers
            </div>
            <div className="flex items-center gap-2 text-slate-500 font-medium">
              <ShieldCheck size={20} className="text-volt-accent" /> Eco Certified
            </div>
            <div className="flex items-center gap-2 text-slate-500 font-medium">
              <Leaf size={20} className="text-volt-accent" /> Sustainable Tech
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative lg:h-[560px] xl:h-[620px] hidden lg:block"
        >
          {/* Main Hero Image Frame */}
          <div className="absolute inset-0 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 flex items-center justify-center p-8">
             <img 
               src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=800" 
               alt="Smart Home Electronics" 
               className="w-full h-full object-cover rounded-3xl"
             />
             
             {/* Floating badge */}
             <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
               className="absolute left-4 top-1/4 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4"
             >
               <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-700">
                  <Zap size={24} />
               </div>
               <div>
                 <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Energy Saver</p>
                 <p className="text-volt-dark font-extrabold text-lg">-40% Power</p>
               </div>
             </motion.div>

             <motion.div 
               animate={{ y: [0, 15, 0] }}
               transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
               className="absolute right-4 bottom-1/4 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4"
             >
                <div className="w-12 h-12 bg-lime-100 rounded-full flex items-center justify-center text-lime-700">
                  <Leaf size={24} />
               </div>
               <div>
                 <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Sustainable</p>
                 <p className="text-volt-dark font-extrabold text-lg">100% Eco</p>
               </div>
             </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;