import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Droplet, Wind } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Drishti Smart OLED TV 55"',
    desc: 'Breathtaking clarity with an eco-friendly ultra-slim panel and webOS.',
    price: '₹63,750',
    originalPrice: '₹81,600',
    icon: <Monitor size={48} />,
    color: 'bg-yellow-100 text-yellow-700',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 2,
    name: 'Verapure Alkaline Amrit',
    desc: 'Advanced multi-stage alkaline purification for healthy mineral water.',
    price: '₹44,250',
    originalPrice: '₹56,640',
    icon: <Droplet size={48} />,
    color: 'bg-lime-100 text-lime-700',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 3,
    name: 'Hawa AI Smart BLDC Fan',
    desc: 'Intelligent airflow that saves up to 60% of electricity instantly.',
    price: '₹6,375',
    originalPrice: '₹8,160',
    icon: <Wind size={48} />,
    color: 'bg-green-100 text-green-700',
    image: 'https://images.unsplash.com/photo-1582216853245-132da9fe5bca?auto=format&fit=crop&q=80&w=600'
  }
];

const Products = () => {
  return (
    <section id="products" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-extrabold text-volt-dark mb-4 tracking-tight">Eco-Engineered Collection</h2>
          <p className="text-slate-500 text-lg">
            Discover our flagship lineup of premium, sustainable electronics designed to elevate your living standard while protecting the planet.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((p, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              key={p.id}
              className="group rounded-3xl bg-slate-50 border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all cursor-pointer flex flex-col h-full relative"
            >
              <div className="h-64 overflow-hidden relative p-4 flex items-center justify-center bg-white group-hover:scale-105 transition-transform duration-500 rounded-t-3xl">
                <img src={p.image} alt={p.name} className="object-cover w-full h-full rounded-2xl opacity-80 group-hover:opacity-100" />
                <div className={`absolute right-4 top-4 w-16 h-16 ${p.color} rounded-2xl flex items-center justify-center shadow-lg transform rotate-12 group-hover:rotate-0 transition-transform`}>
                   {p.icon}
                </div>
              </div>
              
              <div className="p-8 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-volt-dark mb-3 group-hover:text-volt-accent transition-colors">{p.name}</h3>
                  <p className="text-slate-500 leading-relaxed mb-6">{p.desc}</p>
                </div>
                
                <div className="flex justify-between items-end border-t border-slate-200 pt-6">
                   <div>
                     <p className="text-sm text-slate-400 line-through font-medium">{p.originalPrice}</p>
                     <p className="text-2xl font-extrabold text-volt-dark">{p.price}</p>
                   </div>
                   <button className="bg-volt-accent text-white px-5 py-2.5 rounded-xl font-semibold opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all hover:bg-lime-700">
                     Buy Now
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <button className="inline-block border-2 border-volt-accent text-volt-accent font-bold px-10 py-4 rounded-full hover:bg-volt-accent hover:text-white transition-colors">
              View Complete Catalog
           </button>
        </div>
        
      </div>
    </section>
  );
};

export default Products;