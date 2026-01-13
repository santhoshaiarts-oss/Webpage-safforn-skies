import React from 'react';
import { Icon } from './Icon';
import { SITE_CONFIG } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-sky-charcoal text-white py-12 md:py-16 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4 md:px-8 grid md:grid-cols-3 gap-8 md:gap-12">
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-headline font-bold mb-4">
            GRC <span className="text-grc-terracotta">SAFFRON</span>
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
            Reimagining luxury living on Kanakapura Road. A sanctuary of peace, designed for the modern connoisseur.
          </p>
        </div>
        
        <div className="text-center md:text-left">
          <h4 className="font-bold tracking-widest uppercase text-sm mb-6 text-gray-500">Quick Links</h4>
          <ul className="space-y-3 text-sm text-gray-300">
            <li><a href="#overview" className="hover:text-grc-terracotta transition-colors">Project Overview</a></li>
            <li><a href="#amenities" className="hover:text-grc-terracotta transition-colors">Amenities</a></li>
            <li><a href="#plans" className="hover:text-grc-terracotta transition-colors">Master Plan</a></li>
          </ul>
        </div>
        
        <div className="text-center md:text-left">
          <h4 className="font-bold tracking-widest uppercase text-sm mb-6 text-gray-500">Contact Us</h4>
          <p className="text-gray-300 text-sm mb-2">Kanakapura Road, Bangalore</p>
          <div className="flex flex-col gap-3 mt-6">
            <a 
              href={SITE_CONFIG.whatsappLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white px-4 py-3 rounded-md flex items-center justify-center gap-2 hover:bg-[#128C7E] transition-colors font-bold text-sm shadow-md"
            >
              <Icon name="MessageCircle" size={18} /> Chat on WhatsApp
            </a>
            <a 
              href={SITE_CONFIG.phoneLink} 
              className="border border-gray-600 text-white px-4 py-3 rounded-md flex items-center justify-center gap-2 hover:bg-white hover:text-sky-charcoal transition-colors font-bold text-sm"
            >
              <Icon name="Phone" size={18} /> {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 mt-12 pt-8 border-t border-gray-800 text-center text-xs text-gray-600">
        &copy; 2024 GRC Infra. All rights reserved. | RERA No: PRM/KA/RERA/1251/310/PR/123456
      </div>
    </footer>
  );
};
