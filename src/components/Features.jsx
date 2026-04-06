import React from 'react';
import { motion } from 'framer-motion';
import { Gift, Plane, CreditCard, LayoutGrid } from 'lucide-react';

const Features = () => {
  const cards = [
    {
      title: "Rewards Programme",
      desc: "Earn points on every sale and milestone. Cash them in for gifts, cashback, or special recognition.",
      icon: <Gift className="w-8 h-8 text-lime-700" />,
      bg: "bg-lime-100",
      border: "border-lime-200"
    },
    {
      title: "Travel Experiences",
      desc: "Top performers unlock fully sponsored travel to international and domestic luxurious retreats.",
      icon: <Plane className="w-8 h-8 text-yellow-700" />,
      bg: "bg-yellow-100",
      border: "border-yellow-200"
    },
    {
      title: "Fintech Expert Access",
      desc: "Get exclusive tools for electric mobility financing and seamless digital payments.",
      icon: <CreditCard className="w-8 h-8 text-green-700" />,
      bg: "bg-green-100",
      border: "border-green-200"
    },
    {
      title: "Franchise Ecosystem",
      desc: "Join 9+ outlets and grow our ecosystem. We provide full consultation and robust infrastructure.",
      icon: <LayoutGrid className="w-8 h-8 text-volt-accent" />,
      bg: "bg-lime-100",
      border: "border-lime-200"
    }
  ];

  return (
    <section id="rewards" className="py-24 bg-slate-50 border-t border-slate-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-volt-dark mb-6 leading-tight">
            More than a brand. <br/>
            <span className="text-volt-accent">It's a Lifestyle.</span>
          </h2>
          <p className="text-lg text-slate-500 mb-10 leading-relaxed">
            By choosing VoltVera, you don't just upgrade your home—you join a premier network built on sustainability, rewards, and mutual success. Unlock exceptional perks tailored just for you.
          </p>
          
          <div className="grid sm:grid-cols-2 gap-6">
            {cards.map((card, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className={`p-6 rounded-3xl bg-white border ${card.border} shadow-sm hover:shadow-md transition-all`}
              >
                <div className={`w-14 h-14 ${card.bg} rounded-2xl flex items-center justify-center mb-6`}>
                  {card.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-800 mb-2">{card.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        <div className="relative h-[700px] hidden lg:block rounded-[3rem] overflow-hidden group">
           <img 
             src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=800" 
             alt="Luxury Home" 
             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-volt-dark/90 via-volt-dark/40 to-transparent"></div>
           
           <div className="absolute bottom-12 left-12 right-12 z-10 text-white">
             <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20">
               <h3 className="text-2xl font-bold mb-2">Franchise With VoltVera</h3>
               <p className="text-white/80 mb-6 text-sm">Join a flourishing EV & Eco-Tech ecosystem. We provide the roadmap to success.</p>
               <button className="bg-volt-secondary text-slate-900 px-6 py-3 rounded-xl font-bold w-full hover:bg-yellow-300 transition-colors">
                 Get Consultation Now
               </button>
             </div>
           </div>
        </div>

      </div>
    </section>
  );
};

export default Features;