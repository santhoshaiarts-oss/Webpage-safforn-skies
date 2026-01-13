import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Amenities } from './components/Amenities';
import { Gallery } from './components/Gallery';
import { Connectivity } from './components/Connectivity';
import { FloorPlans } from './components/FloorPlans';
import { Footer } from './components/Footer';
import { Modal } from './components/Modal';
import { Icon } from './components/Icon';
import { ModalState, ModalType } from './types';
import { SITE_CONFIG } from './constants';

const App: React.FC = () => {
  const [modalState, setModalState] = useState<ModalState>({ isOpen: false, type: 'enquire' });

  const openModal = (type: ModalType) => setModalState({ isOpen: true, type });
  const closeModal = () => setModalState({ ...modalState, isOpen: false });

  return (
    <div className="antialiased selection:bg-grc-terracotta selection:text-white font-body bg-off-white text-gray-800 overflow-x-hidden">
      <Navigation onOpenModal={openModal} />
      <Hero onOpenModal={openModal} />
      <About />
      <Amenities />
      <Gallery />
      <Connectivity />
      <FloorPlans onOpenModal={openModal} />
      <Footer />
      <Modal state={modalState} onClose={closeModal} />

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed bottom-0 w-full md:hidden flex z-40 shadow-[0_-4px_10px_rgba(0,0,0,0.15)]">
        <button 
          onClick={() => openModal('enquire')} 
          className="flex-1 bg-white text-sky-charcoal py-4 font-bold uppercase text-xs tracking-widest border-t border-gray-200 active:bg-gray-100"
        >
          Enquire
        </button>
        <a 
          href={SITE_CONFIG.phoneLink} 
          className="flex-1 bg-grc-terracotta text-white py-4 font-bold uppercase text-xs tracking-widest flex items-center justify-center active:bg-[#a0451a]"
        >
          Call Now
        </a>
        <a 
          href={SITE_CONFIG.whatsappLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex-[0.5] bg-[#25D366] text-white py-4 font-bold uppercase text-xs tracking-widest flex items-center justify-center active:bg-[#1f9f4e]"
        >
          <Icon name="MessageCircle" size={20} />
        </a>
      </div>
    </div>
  );
};

export default App;
