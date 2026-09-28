import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function FloatingWidgets() {
  const { t, lang } = useApp();

  return (
    <div className={`fixed bottom-4 ${lang === 'AR' ? 'left-4 sm:left-6 items-start' : 'right-4 sm:right-6 items-end'} sm:bottom-6 z-50 flex flex-col gap-2.5 sm:gap-3 pointer-events-auto`}>
      
      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/971509851985?text=Hello%20Yazji%20Real%20Estate,%20I%20would%20like%20to%20inquire%20about%20property%20management%20services." 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-3 py-2.5 sm:px-4 sm:py-3 bg-[#25D366] text-white rounded-full font-bold text-xs shadow-2xl hover:scale-105 active:scale-95 transition-all group border border-white/20 pulse-glow"
        aria-label="Contact Yazji Real Estate on WhatsApp"
      >
        <MessageCircle size={18} className="fill-current shrink-0" />
        <span className="text-xs font-semibold">{t('w_whatsapp')}</span>
      </a>

      {/* Call Direct Button */}
      <a 
        href="tel:+97143851985" 
        className="flex items-center gap-2 px-3 py-2.5 sm:px-4 sm:py-3 bg-gradient-to-r from-[#D4AF37] to-[#9A7B38] text-[#0A192F] rounded-full font-bold text-xs shadow-2xl hover:scale-105 active:scale-95 transition-all group border border-white/20"
        aria-label="Call Yazji Real Estate Direct"
      >
        <Phone size={16} className="fill-current shrink-0" />
        <span className="text-xs font-bold">{t('w_call')}</span>
      </a>

    </div>
  );
}
