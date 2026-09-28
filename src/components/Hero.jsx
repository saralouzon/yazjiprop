import React, { useEffect, useState } from 'react';
import { ArrowRight, Shield, Award, Building2, TrendingUp } from 'lucide-react';
import skylineImg from '../assets/dubai_skyline.png';
import BrandLogo from './BrandLogo';
import { useApp } from '../context/AppContext';

export default function Hero() {
  const { t } = useApp();
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth > 768) {
        setOffsetY(window.scrollY * 0.35);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="hero" className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden bg-[#FAF6F0] dark:bg-[#0A192F] transition-colors duration-300">
      
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 transition-transform duration-75 scale-105"
        style={{ 
          backgroundImage: `url(${skylineImg})`,
          transform: `translateY(${offsetY}px)`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6F0]/90 via-[#FAF6F0]/75 to-[#FAF6F0]/90 dark:from-[#070F1E] dark:via-[#0A192F]/85 dark:to-[#070F1E]/90 transition-colors duration-300"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#FAF6F0] dark:to-[#070F1E]"></div>
      </div>

      <div className="container relative z-10 text-center max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Header Pill */}
        <div className="inline-flex items-center gap-3 px-4 py-2 sm:px-6 sm:py-2.5 rounded-full bg-white/90 dark:bg-[#0A192F]/90 border border-[#D4AF37]/40 shadow-xl mb-6 sm:mb-8 backdrop-blur-md max-w-full">
          <BrandLogo size="small" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-ping shrink-0"></span>
          <span className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-wider text-gray-800 dark:text-gray-200 uppercase truncate">
            {t('hero_badge')}
          </span>
        </div>

        {/* Main Headline with generous Arabic & English line height */}
        <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0A192F] dark:text-white leading-relaxed sm:leading-relaxed md:leading-[1.4] lg:leading-[1.4] mb-6 sm:mb-8 font-heading tracking-tight">
          <span className="block mb-2">{t('hero_title_1')}</span>
          <span className="text-gold-gradient block mb-2">
            {t('hero_title_2')}
          </span>
          <span className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-light italic text-gray-700 dark:text-gray-300 font-serif block">
            {t('hero_title_3')}
          </span>
        </h1>

        {/* Sub-headline */}
        <p className="text-sm sm:text-base md:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto mb-8 sm:mb-10 font-normal leading-relaxed">
          {t('hero_desc')}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mb-12 sm:mb-16">
          <a href="#list-property" className="btn-gold text-sm sm:text-base px-6 py-3.5 sm:px-8 sm:py-4 pulse-glow w-full sm:w-auto justify-center">
            <span>{t('btn_list_property')}</span>
            <ArrowRight size={18} className="rtl:rotate-180" />
          </a>

          <a href="#management" className="btn-outline-gold text-sm sm:text-base px-6 py-3.5 sm:px-8 sm:py-4 w-full sm:w-auto justify-center">
            <span>{t('btn_explore_services')}</span>
          </a>
        </div>

        {/* Corporate Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto text-left rtl:text-right">
          <div className="glass-card p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3">
            <div className="p-2 sm:p-2.5 rounded-lg bg-[#D4AF37]/15 text-[#9A7B38] dark:text-[#D4AF37] shrink-0">
              <Shield size={18} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <div>
              <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">{t('badge_gov')}</p>
              <p className="text-xs sm:text-sm font-bold text-[#0A192F] dark:text-white leading-relaxed">{t('badge_gov_val')}</p>
            </div>
          </div>

          <div className="glass-card p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3">
            <div className="p-2 sm:p-2.5 rounded-lg bg-[#D4AF37]/15 text-[#9A7B38] dark:text-[#D4AF37] shrink-0">
              <Award size={18} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <div>
              <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">{t('badge_legacy')}</p>
              <p className="text-xs sm:text-sm font-bold text-[#0A192F] dark:text-white leading-relaxed">{t('badge_legacy_val')}</p>
            </div>
          </div>

          <div className="glass-card p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3">
            <div className="p-2 sm:p-2.5 rounded-lg bg-[#D4AF37]/15 text-[#9A7B38] dark:text-[#D4AF37] shrink-0">
              <Building2 size={18} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <div>
              <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">{t('badge_portfolio')}</p>
              <p className="text-xs sm:text-sm font-bold text-[#0A192F] dark:text-white leading-relaxed">{t('badge_portfolio_val')}</p>
            </div>
          </div>

          <div className="glass-card p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3">
            <div className="p-2 sm:p-2.5 rounded-lg bg-[#D4AF37]/15 text-[#9A7B38] dark:text-[#D4AF37] shrink-0">
              <TrendingUp size={18} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <div>
              <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">{t('badge_opt')}</p>
              <p className="text-xs sm:text-sm font-bold text-[#0A192F] dark:text-white leading-relaxed">{t('badge_opt_val')}</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
