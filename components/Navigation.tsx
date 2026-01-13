import React, { useState, useEffect } from 'react';
import { Icon } from './Icon';
import { ModalType } from '../types';

interface NavigationProps {
  onOpenModal: (type: ModalType) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ onOpenModal }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className={`text-xl md:text-2xl font-headline font-bold tracking-wider ${scrolled ? 'text-sky-charcoal' : 'text-white'}`}>
          GRC <span className="text-grc-terracotta">SAFFRON</span>
        </div>
        
        <div className="hidden md:flex gap-8 items-center">
          {['Overview', 'Amenities', 'Gallery', 'Location', 'Plans'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className={`text-sm font-bold tracking-widest uppercase hover:text-grc-terracotta transition-colors ${scrolled ? 'text-gray-600' : 'text-gray-200'}`}
            >
              {item}
            </a>
          ))}
          <button 
            onClick={() => onOpenModal('enquire')} 
            className="bg-grc-terracotta text-white px-6 py-2 rounded-sm font-bold text-xs tracking-widest hover:bg-sky-charcoal transition-colors uppercase"
          >
            Enquire Now
          </button>
        </div>
        
        <div className="md:hidden">
          <button 
            onClick={() => onOpenModal('enquire')} 
            className={`text-sm font-bold uppercase tracking-wider border px-3 py-1 rounded flex items-center gap-2 ${scrolled ? 'border-sky-charcoal text-sky-charcoal' : 'border-white text-white'}`}
          >
            <Icon name="Menu" size={16} /> Menu
          </button>
        </div>
      </div>
    </nav>
  );
};
