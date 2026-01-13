import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from './Icon';
import { ModalType } from '../types';
import { SITE_CONFIG } from '../constants';

interface HeroProps {
  onOpenModal: (type: ModalType) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenModal }) => {
  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden bg-sky-charcoal">
      <motion.div 
        initial={{ scale: 1.1 }} 
        animate={{ scale: 1 }} 
        transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "linear" }} 
        className="absolute inset-0 z-0"
      >
        <img 
          src={SITE_CONFIG.images.hero} 
          alt="Luxury Villa Facade" 
          className="w-full h-full object-cover opacity-60" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sky-charcoal via-sky-charcoal/40 to-transparent"></div>
      </motion.div>

      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4 max-w-5xl mx-auto mt-16">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }} 
          className="text-4xl md:text-7xl font-headline text-white mb-6 leading-tight"
        >
          Elevate Your <br/> <span className="text-grc-terracotta italic">Perspective</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 0.4, duration: 0.8 }} 
          className="text-gray-300 text-base md:text-xl max-w-2xl mb-10 font-light px-2"
        >
          <span className="font-bold text-white tracking-wide block mb-2">3 BHK Villaments & 4 BHK Row Villas</span>
          on Kanakapura Road, starting from <span className="text-white font-bold">₹2.27 Cr*</span>
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.6 }} 
          className="flex flex-col w-full md:w-auto md:flex-row gap-4 px-6 md:px-0"
        >
          <button 
            onClick={() => onOpenModal('brochure')} 
            className="bg-grc-terracotta hover:bg-white hover:text-grc-terracotta text-white px-8 py-4 text-sm font-bold tracking-widest uppercase transition-all w-full md:min-w-[200px] shadow-lg"
          >
            Download Brochure
          </button>
          <button 
            onClick={() => onOpenModal('visit')} 
            className="border border-white text-white hover:bg-white hover:text-sky-charcoal px-8 py-4 text-sm font-bold tracking-widest uppercase transition-all w-full md:min-w-[200px] flex items-center justify-center gap-2"
          >
            <Icon name="Calendar" size={16} /> Schedule Visit
          </button>
        </motion.div>
      </div>
      
      <motion.div 
        animate={{ y: [0, 10, 0] }} 
        transition={{ duration: 2, repeat: Infinity }} 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white opacity-50 hidden md:block"
      >
        <Icon name="ArrowDown" size={32} />
      </motion.div>
    </section>
  );
};
