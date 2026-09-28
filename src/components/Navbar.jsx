import React, { useState, useEffect } from 'react';
import { Phone, ArrowRight, Globe, Menu, X, ShieldCheck } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState('EN');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-[#0A192F]/95 backdrop-blur-md py-2.5 sm:py-3 border-b border-[#D4AF37]/30 shadow-2xl' 
        : 'bg-gradient-to-b from-[#070F1E]/95 via-[#070F1E]/60 to-transparent py-4 sm:py-5'
    }`}>
      <div className="container px-4 sm:px-6 flex items-center justify-between">
        
        {/* Seamless Professional Brand Logo */}
        <a href="#hero" className="flex items-center gap-3 group focus:outline-none">
          <BrandLogo size="medium" />
          <div className="hidden xl:flex flex-col border-l border-[#D4AF37]/30 pl-3">
            <span className="text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase">Established 1985</span>
            <span className="text-[9px] text-gray-400 tracking-wider">Dubai • UAE</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          <a href="#hero" className="text-xs xl:text-sm font-medium text-gray-200 hover:text-[#D4AF37] transition-colors">Home</a>
          <a href="#legacy" className="text-xs xl:text-sm font-medium text-gray-200 hover:text-[#D4AF37] transition-colors">40-Year Legacy</a>
          <a href="#management" className="text-xs xl:text-sm font-medium text-gray-200 hover:text-[#D4AF37] transition-colors">Asset Management</a>
          <a href="#offplan" className="text-xs xl:text-sm font-medium text-gray-200 hover:text-[#D4AF37] transition-colors">Off-Plan Advisory</a>
          <a href="#contact" className="text-xs xl:text-sm font-medium text-gray-200 hover:text-[#D4AF37] transition-colors">Contact HQ</a>
        </nav>

        {/* Action Controls */}
        <div className="hidden md:flex items-center gap-3 xl:gap-4">
          <button 
            onClick={() => setLang(lang === 'EN' ? 'AR' : 'EN')}
            className="flex items-center gap-1 text-xs font-semibold text-gray-300 hover:text-[#D4AF37] px-2.5 py-1.5 rounded-full border border-white/10 hover:border-[#D4AF37]/40 transition-all"
            aria-label="Toggle Language"
          >
            <Globe size={13} className="text-[#D4AF37]" />
            <span>{lang}</span>
          </button>

          <a href="#list-property" className="btn-gold text-xs px-4 py-2.5 sm:px-6 sm:py-3">
            <span>List Your Property</span>
            <ArrowRight size={14} />
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <a href="#list-property" className="sm:hidden btn-gold text-[10px] px-3 py-2 font-bold">
            List Property
          </a>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-200 hover:text-[#D4AF37] p-2 focus:outline-none rounded-lg border border-white/10 bg-[#0A192F]"
            aria-label="Toggle Mobile Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A192F] border-b border-[#D4AF37]/30 px-6 py-6 space-y-4 animate-fadeIn shadow-2xl max-h-[85vh] overflow-y-auto">
          <div className="pb-3 border-b border-white/10 flex items-center justify-between">
            <span className="text-xs uppercase font-bold text-[#D4AF37] tracking-widest">Navigation Menu</span>
            <button 
              onClick={() => setLang(lang === 'EN' ? 'AR' : 'EN')}
              className="flex items-center gap-1 text-xs font-semibold text-gray-300 px-3 py-1 rounded-full border border-white/10"
            >
              <Globe size={13} className="text-[#D4AF37]" />
              <span>{lang}</span>
            </button>
          </div>

          <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-semibold text-gray-200 hover:text-[#D4AF37] border-b border-white/5">Home</a>
          <a href="#legacy" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-semibold text-gray-200 hover:text-[#D4AF37] border-b border-white/5">40-Year Legacy</a>
          <a href="#management" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-semibold text-gray-200 hover:text-[#D4AF37] border-b border-white/5">Asset Management Services</a>
          <a href="#offplan" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-semibold text-gray-200 hover:text-[#D4AF37] border-b border-white/5">Off-Plan Advisory</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-semibold text-gray-200 hover:text-[#D4AF37]">Contact Executive HQ</a>
          
          <div className="pt-4 flex flex-col gap-3">
            <a href="#list-property" onClick={() => setMobileMenuOpen(false)} className="btn-gold w-full justify-center text-sm py-3.5">
              List Your Property With Us
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
