import React from 'react';
import { Icon } from './Icon';
import { AMENITIES } from '../constants';

export const Amenities: React.FC = () => {
  return (
    <section id="amenities" className="py-20 bg-sky-charcoal text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 pointer-events-none"></div>
      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-headline mb-4">World-Class Amenities</h2>
          <p className="text-gray-400">Curated experiences for every generation.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {AMENITIES.map((item, idx) => (
            <div 
              key={idx} 
              className="group border border-gray-700 hover:border-grc-terracotta p-6 md:p-8 transition-colors duration-300 flex flex-col items-center justify-center gap-4 text-center cursor-default bg-sky-charcoal/50 md:bg-transparent"
            >
              <div className="text-grc-terracotta group-hover:scale-110 transition-transform duration-300">
                <Icon name={item.icon} size={32} />
              </div>
              <h3 className="text-lg md:text-xl font-headline tracking-wide">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
