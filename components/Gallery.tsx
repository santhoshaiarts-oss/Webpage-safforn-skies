import React from 'react';
import { Icon } from './Icon';
import { SITE_CONFIG } from '../constants';

export const Gallery: React.FC = () => {
  // Triple the array to ensure smooth infinite scroll without gaps
  const displayImages = [...SITE_CONFIG.images.gallery, ...SITE_CONFIG.images.gallery, ...SITE_CONFIG.images.gallery];

  return (
    <section id="gallery" className="py-20 bg-gray-50 overflow-hidden">
      <div className="text-center mb-10 px-4">
        <h2 className="text-3xl md:text-4xl font-headline text-sky-charcoal mb-3">Visual Tour</h2>
        <p className="text-gray-600">Glimpses of your future home.</p>
      </div>
      
      <div className="relative w-full overflow-hidden group">
        <div className="flex gap-4 md:gap-6 w-max animate-marquee">
          {displayImages.map((src, i) => (
            <div 
              key={i} 
              className="w-[280px] md:w-[400px] aspect-[4/3] rounded-lg overflow-hidden flex-shrink-0 relative shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] cursor-pointer"
            >
              <img 
                src={src} 
                alt={`Gallery ${i}`} 
                className="w-full h-full object-cover"
                loading="lazy" 
              />
              <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 hover:opacity-100">
                <div className="bg-white/90 p-2 rounded-full text-sky-charcoal shadow-md">
                  <Icon name="Waves" size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <p className="text-center text-xs text-gray-400 mt-6 tracking-widest uppercase">Hover to pause & explore</p>
    </section>
  );
};
