import React from 'react';
import { Icon } from './Icon';
import { SITE_CONFIG, HIGHLIGHTS } from '../constants';

export const About: React.FC = () => {
  return (
    <section id="overview" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="relative order-2 md:order-1">
          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-grc-terracotta hidden md:block"></div>
          <img 
            src={SITE_CONFIG.images.about} 
            alt="Interior Living Room" 
            className="w-full h-[300px] md:h-[500px] object-cover shadow-2xl rounded-sm" 
          />
          <div className="absolute -bottom-6 -right-6 bg-sky-charcoal text-white p-6 md:p-8 max-w-xs shadow-xl hidden md:block">
            <p className="font-headline text-xl md:text-2xl italic">"Where the sky is not the limit, but your home."</p>
          </div>
        </div>
        
        <div className="order-1 md:order-2">
          <h4 className="text-grc-terracotta font-bold tracking-widest uppercase mb-2 text-sm md:text-base">The Philosophy</h4>
          <h2 className="text-3xl md:text-5xl font-headline text-sky-charcoal mb-4 md:mb-6">Designed for the <br className="hidden md:block"/>Discerning Few</h2>
          <p className="text-gray-600 mb-6 leading-relaxed text-base md:text-lg">
            GRC Saffron Skies isn't just an address; it's a statement. Located on the rapidly appreciating Kanakapura Road, these residences offer a blend of serenity and connectivity rarely found in Bangalore.
          </p>
          <ul className="space-y-3 md:space-y-4 mb-8">
            {HIGHLIGHTS.map((item, i) => (
              <li key={i} className="flex items-start md:items-center gap-3 text-gray-700 font-medium">
                <span className="text-grc-terracotta mt-1 md:mt-0 flex-shrink-0">
                  <Icon name="Check" size={18} />
                </span>
                <span className="text-sm md:text-base">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
