import React, { useState, useEffect } from 'react';
import { Phone, ArrowRight, Globe, Menu, X, Sun, Moon } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { lang, theme, toggleLang, toggleTheme, t } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
        ? 'bg-white/95 dark:bg-[#0A192F]/95 backdrop-blur-md py-2.5 sm:py-3 border-b border-[#D4AF37]/30 shadow-lg dark:shadow-2xl' 
        : 'bg-gradient-to-b from-white/95 dark:from-[#070F1E]/95 via-transparent to-transparent py-4 sm:py-5'
    }`}>
      <div className="container px-4 sm:px-6 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-3 group focus:outline-none">
          <BrandLogo size="medium" />
          <div className="hidden xl:flex flex-col border-l dark:border-[#D4AF37]/30 border-gray-300 pl-3 rtl:border-l-0 rtl:border-r rtl:pl-0 rtl:pr-3">
            <span className="text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase">{t('est_1985')}</span>
            <span className="text-[9px] text-gray-500 dark:text-gray-400 tracking-wider">{t('dubai_uae')}</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          <a href="#hero" className="text-xs xl:text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-[#D4AF37] dark:hover:text-[#D4AF37] transition-colors">{t('nav_home')}</a>
          <a href="#legacy" className="text-xs xl:text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-[#D4AF37] dark:hover:text-[#D4AF37] transition-colors">{t('nav_legacy')}</a>
          <a href="#management" className="text-xs xl:text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-[#D4AF37] dark:hover:text-[#D4AF37] transition-colors">{t('nav_services')}</a>
          <a href="#offplan" className="text-xs xl:text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-[#D4AF37] dark:hover:text-[#D4AF37] transition-colors">{t('nav_offplan')}</a>
          <a href="#contact" className="text-xs xl:text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-[#D4AF37] dark:hover:text-[#D4AF37] transition-colors">{t('nav_contact')}</a>
        </nav>

        {/* Action Controls */}
        <div className="hidden md:flex items-center gap-3">
          
          {/* Theme Switcher Toggle */}
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full border border-gray-300 dark:border-white/10 text-gray-700 dark:text-gray-200 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all"
            title="Toggle Light/Dark Theme"
          >
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} className="text-[#D4AF37]" />}
          </button>

          {/* Language Switcher Toggle */}
          <button 
            onClick={toggleLang}
            className="flex items-center gap-1 text-xs font-bold text-gray-800 dark:text-gray-200 hover:text-[#D4AF37] px-3 py-1.5 rounded-full border border-gray-300 dark:border-white/10 hover:border-[#D4AF37] transition-all"
          >
            <Globe size={13} className="text-[#D4AF37]" />
            <span>{lang === 'EN' ? 'العربية' : 'English'}</span>
          </button>

          <a href="#list-property" className="btn-gold text-xs px-4 py-2.5 sm:px-5 sm:py-2.5 font-bold">
            <span>{t('nav_list_property')}</span>
            <ArrowRight size={14} className="rtl:rotate-180" />
          </a>
        </div>

        {/* Mobile Header Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button 
            onClick={toggleTheme}
            className="p-1.5 rounded-full border border-gray-300 dark:border-white/10 text-gray-700 dark:text-gray-200"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} className="text-[#D4AF37]" />}
          </button>

          <button 
            onClick={toggleLang}
            className="text-xs font-bold text-gray-800 dark:text-gray-200 px-2 py-1 border rounded"
          >
            {lang === 'EN' ? 'العربية' : 'EN'}
          </button>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-800 dark:text-gray-200 hover:text-[#D4AF37] p-2 focus:outline-none rounded-lg border border-gray-300 dark:border-white/10 bg-white dark:bg-[#0A192F]"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-[#0A192F] border-b border-[#D4AF37]/30 px-6 py-6 space-y-4 animate-fadeIn shadow-2xl max-h-[85vh] overflow-y-auto">
          <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-bold text-gray-800 dark:text-gray-200 hover:text-[#D4AF37] border-b border-gray-100 dark:border-white/5">{t('nav_home')}</a>
          <a href="#legacy" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-bold text-gray-800 dark:text-gray-200 hover:text-[#D4AF37] border-b border-gray-100 dark:border-white/5">{t('nav_legacy')}</a>
          <a href="#management" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-bold text-gray-800 dark:text-gray-200 hover:text-[#D4AF37] border-b border-gray-100 dark:border-white/5">{t('nav_services')}</a>
          <a href="#offplan" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-bold text-gray-800 dark:text-gray-200 hover:text-[#D4AF37] border-b border-gray-100 dark:border-white/5">{t('nav_offplan')}</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-bold text-gray-800 dark:text-gray-200 hover:text-[#D4AF37]">{t('nav_contact')}</a>
          
          <div className="pt-4 flex flex-col gap-3">
            <a href="#list-property" onClick={() => setMobileMenuOpen(false)} className="btn-gold w-full justify-center text-sm py-3.5 font-bold">
              {t('nav_list_property')}
              <ArrowRight size={16} className="rtl:rotate-180" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
