import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from './Icon';
import { ModalType } from '../types';
import { SITE_CONFIG, FLOOR_PLANS } from '../constants';

interface FloorPlansProps {
  onOpenModal: (type: ModalType) => void;
}

export const FloorPlans: React.FC<FloorPlansProps> = ({ onOpenModal }) => {
  return (
    <section id="plans" className="py-20 bg-off-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline text-sky-charcoal mb-4">Exclusive Layouts</h2>
          <p className="text-gray-600">Explore our thoughtfully designed residences.</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {FLOOR_PLANS.map((plan, idx) => (
            <motion.div 
              key={idx} 
              whileHover={{ y: -5 }} 
              onClick={() => onOpenModal('plans')} 
              className="bg-white rounded-xl shadow-xl overflow-hidden cursor-pointer group border border-gray-100 relative"
            >
              <div className="h-64 relative overflow-hidden bg-gray-200">
                <img 
                  src={plan.image} 
                  alt={plan.label} 
                  className="w-full h-full object-cover blur-sm transition-all duration-500 group-hover:blur-md group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-black/10 flex flex-col items-center justify-center backdrop-blur-[1px]">
                  <div className="bg-white/90 p-3 rounded-full mb-2">
                    <Icon name="Lock" size={24} className="text-sky-charcoal" />
                  </div>
                  <span className="bg-sky-charcoal text-white px-4 py-1 text-xs font-bold tracking-widest uppercase rounded-sm">
                    Unlock Floor Plan
                  </span>
                </div>
              </div>
              <div className="p-6 md:p-8 text-center">
                <h3 className="text-xl md:text-2xl font-headline text-sky-charcoal font-bold mb-2">{plan.label}</h3>
                <p className="text-grc-terracotta font-bold text-lg md:text-xl mb-3">{plan.price}</p>
                <p className="text-gray-600 text-sm mb-6">{plan.desc}</p>
                <button className="w-full border-2 border-sky-charcoal text-sky-charcoal font-bold py-3 uppercase text-sm tracking-widest hover:bg-sky-charcoal hover:text-white transition-colors">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
