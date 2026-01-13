import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from './Icon';
import { SITE_CONFIG, CONNECTIVITY_POINTS } from '../constants';

export const Connectivity: React.FC = () => {
  return (
    <section id="location" className="py-16 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-headline text-sky-charcoal mb-4">Connected to Nature,<br/>Linked to the City</h2>
          <p className="text-grc-terracotta font-medium">Kanakapura Road: Bangalore's Greenest Growth Hub</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {CONNECTIVITY_POINTS.map((p, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -5 }} 
              className="bg-off-white p-4 md:p-6 rounded-lg text-center border border-gray-100 overflow-hidden relative group"
            >
              <div className="bg-white w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4 shadow-sm text-grc-terracotta relative z-10">
                <Icon name={p.icon} size={20} />
              </div>
              <h4 className="text-2xl md:text-3xl font-headline text-sky-charcoal mb-1">{p.special ? "10 Mins" : p.time}</h4>
              <p className="text-xs md:text-sm text-sky-charcoal font-bold leading-tight mb-1">{p.place}</p>
              <p className="text-[10px] md:text-xs text-gray-500">{p.special ? p.special : p.desc}</p>
            </motion.div>
          ))}
        </div>
        
        <a 
          href={SITE_CONFIG.mapLink} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="block mt-12 w-full h-64 md:h-80 bg-gray-200 rounded-lg overflow-hidden relative group cursor-pointer shadow-lg hover:shadow-2xl transition-all"
        >
          <img 
            src={SITE_CONFIG.images.mapPlaceholder} 
            alt="Map Background" 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-105" 
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/40 transition-all">
            <div className="bg-white text-sky-charcoal px-6 py-2 rounded-full font-bold text-sm shadow-lg flex items-center gap-2 transform group-hover:-translate-y-1 transition-transform">
              <Icon name="MapPin" size={16} /> Open Location Map
            </div>
          </div>
        </a>
      </div>
    </section>
  );
};
