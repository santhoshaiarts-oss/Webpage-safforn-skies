import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from './Icon';
import { ModalState } from '../types';
import { SITE_CONFIG } from '../constants';

interface ModalProps {
  state: ModalState;
  onClose: () => void;
}

export const Modal: React.FC<ModalProps> = ({ state, onClose }) => {
  if (!state.isOpen) return null;
  const isVisitMode = state.type === 'visit';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(isVisitMode ? "Visit Scheduled!" : "Starting download...");

    // Logic to handle download or view plan
    if (!isVisitMode) {
      if (state.type === 'plans') {
        window.open(SITE_CONFIG.costSheetFile, '_blank');
      } else {
        window.open(SITE_CONFIG.brochureFile, '_blank');
      }
    }
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        className="fixed inset-0 z-[100] flex items-center justify-center px-4"
      >
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
        <motion.div 
          initial={{ scale: 0.9, y: 20 }} 
          animate={{ scale: 1, y: 0 }} 
          className="bg-white p-6 md:p-10 max-w-lg w-full relative z-10 shadow-2xl border-t-4 border-grc-terracotta rounded-sm"
        >
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 text-gray-400 hover:text-sky-charcoal"
          >
            <Icon name="X" size={24} />
          </button>
          
          <div className="text-center mb-6">
            <p className="text-grc-terracotta font-bold tracking-widest text-xs uppercase mb-2">
              {isVisitMode ? "Book Your Slot" : "Exclusive Offer"}
            </p>
            <h3 className="text-2xl md:text-3xl font-headline text-sky-charcoal">
              {isVisitMode ? "Schedule a Site Visit" : "Download Brochure"}
            </h3>
            <p className="text-gray-500 mt-2 text-sm">
              {isVisitMode 
                ? "Choose a date in 2026 to experience the luxury firsthand." 
                : "Get detailed floor plans, pricing sheet, and availability."}
            </p>
          </div>
          
          <form className="space-y-4" onSubmit={handleSubmit}>
            {isVisitMode && (
              <div className="bg-gray-50 p-3 rounded border border-gray-200">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                  Select Date (2026)
                </label>
                <input 
                  type="date" 
                  className="w-full bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-grc-terracotta focus:border-grc-terracotta block p-2.5" 
                  min="2026-01-01" 
                  max="2026-12-31" 
                  required 
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Name</label>
              <input 
                type="text" 
                className="w-full border-b-2 border-gray-200 p-2 outline-none focus:border-grc-terracotta transition-colors bg-transparent placeholder-gray-400 text-sm" 
                placeholder="John Doe" 
                required 
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Phone Number</label>
              <input 
                type="tel" 
                className="w-full border-b-2 border-gray-200 p-2 outline-none focus:border-grc-terracotta transition-colors bg-transparent placeholder-gray-400 text-sm" 
                placeholder={SITE_CONFIG.phoneDisplay} 
                required 
              />
            </div>
            {!isVisitMode && (
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Email</label>
                <input 
                  type="email" 
                  className="w-full border-b-2 border-gray-200 p-2 outline-none focus:border-grc-terracotta transition-colors bg-transparent placeholder-gray-400 text-sm" 
                  placeholder="john@example.com" 
                  required 
                />
              </div>
            )}
            <button 
              type="submit" 
              className="w-full bg-sky-charcoal text-white font-bold py-3 md:py-4 mt-4 hover:bg-grc-terracotta transition-colors tracking-widest uppercase text-sm shadow-lg"
            >
              {isVisitMode ? "Confirm Visit" : "Get Instant Access"}
            </button>
            <p className="text-xs text-gray-400 text-center mt-2">Your details are safe with us.</p>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
