import React, { useState, useEffect, useRef } from 'react';
import { History, Globe2, Building } from 'lucide-react';
import yazjiCrest from '../assets/yazji_crest.png';
import { useApp } from '../context/AppContext';

export default function Legacy() {
  const { t } = useApp();
  const [counters, setCounters] = useState({ years: 0, aum: 0, retention: 0, leases: 0 });
  const sectionRef = useRef(null);

  useEffect(() => {
    let animationStarted = false;
    const handleScroll = () => {
      if (!sectionRef.current || animationStarted) return;
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.75) {
        animationStarted = true;
        
        let step = 0;
        const interval = setInterval(() => {
          step++;
          setCounters({
            years: Math.min(40, Math.floor(step * (40 / 40))),
            aum: Math.min(2.5, +(step * (2.5 / 40)).toFixed(1)),
            retention: Math.min(99.4, +(step * (99.4 / 40)).toFixed(1)),
            leases: Math.min(15000, Math.floor(step * (15000 / 40)))
          });

          if (step >= 40) clearInterval(interval);
        }, 30);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="legacy" ref={sectionRef} className="section-padding bg-[#FAF6F0] dark:bg-[#070F1E] border-t border-b border-[#D4AF37]/20 transition-colors duration-300">
      <div className="container">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 px-4">
          <span className="badge-gold mb-3 sm:mb-4">{t('legacy_tag')}</span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#0A192F] dark:text-white mb-4 font-heading">
            {t('legacy_title_1')} <span className="text-gold-gradient">{t('legacy_title_2')}</span>
          </h2>
          <p className="text-gray-700 dark:text-gray-300 text-xs sm:text-base leading-relaxed">
            {t('legacy_desc')}
          </p>
        </div>

        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center mb-16 sm:mb-20 px-4">
          
          {/* Left Visual Crest Emblem */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative p-3 rounded-2xl border border-[#D4AF37]/40 bg-white dark:bg-[#0A192F]/80 shadow-2xl backdrop-blur-md max-w-md w-full text-center group">
              <img 
                src={yazjiCrest} 
                alt="Yazji Real Estate Heritage Crest" 
                className="w-full h-auto rounded-xl object-contain shadow-lg transition-transform duration-500 group-hover:scale-102"
              />
              <div className="mt-4 p-4 bg-[#FAF6F0] dark:bg-[#121212] rounded-xl border border-[#D4AF37]/20">
                <p className="text-xs uppercase font-bold tracking-widest text-[#9A7B38] dark:text-[#D4AF37]">{t('legacy_subtitle')}</p>
                <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 italic mt-1 font-serif">{t('legacy_quote')}</p>
              </div>
            </div>
          </div>

          {/* Right Narrative Timeline */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="space-y-6 text-gray-700 dark:text-gray-300">
              
              <div className="flex gap-3 sm:gap-4 items-start rtl:text-right">
                <div className="p-2.5 sm:p-3 rounded-lg bg-[#D4AF37]/15 text-[#9A7B38] dark:text-[#D4AF37] shrink-0 mt-1">
                  <History size={22} />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0A192F] dark:text-white font-heading mb-1">{t('m1_title')}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{t('m1_desc')}</p>
                </div>
              </div>

              <div className="flex gap-3 sm:gap-4 items-start rtl:text-right">
                <div className="p-2.5 sm:p-3 rounded-lg bg-[#D4AF37]/15 text-[#9A7B38] dark:text-[#D4AF37] shrink-0 mt-1">
                  <Globe2 size={22} />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0A192F] dark:text-white font-heading mb-1">{t('m2_title')}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{t('m2_desc')}</p>
                </div>
              </div>

              <div className="flex gap-3 sm:gap-4 items-start rtl:text-right">
                <div className="p-2.5 sm:p-3 rounded-lg bg-[#D4AF37]/15 text-[#9A7B38] dark:text-[#D4AF37] shrink-0 mt-1">
                  <Building size={22} />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0A192F] dark:text-white font-heading mb-1">{t('m3_title')}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{t('m3_desc')}</p>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Animated Statistics Counter Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 px-4">
          
          <div className="glass-card p-4 sm:p-6 text-center border-b-4 border-b-[#D4AF37]">
            <p className="text-3xl sm:text-5xl font-black text-gold-gradient font-heading mb-1">
              {counters.years}+
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[#0A192F] dark:text-white uppercase tracking-wider">{t('stat_years')}</p>
            <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mt-0.5">{t('stat_years_sub')}</p>
          </div>

          <div className="glass-card p-4 sm:p-6 text-center border-b-4 border-b-[#D4AF37]">
            <p className="text-3xl sm:text-5xl font-black text-gold-gradient font-heading mb-1">
              ${counters.aum}B+
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[#0A192F] dark:text-white uppercase tracking-wider">{t('stat_aum')}</p>
            <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mt-0.5">{t('stat_aum_sub')}</p>
          </div>

          <div className="glass-card p-4 sm:p-6 text-center border-b-4 border-b-[#D4AF37]">
            <p className="text-3xl sm:text-5xl font-black text-gold-gradient font-heading mb-1">
              {counters.retention}%
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[#0A192F] dark:text-white uppercase tracking-wider">{t('stat_retention')}</p>
            <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mt-0.5">{t('stat_retention_sub')}</p>
          </div>

          <div className="glass-card p-4 sm:p-6 text-center border-b-4 border-b-[#D4AF37]">
            <p className="text-3xl sm:text-5xl font-black text-gold-gradient font-heading mb-1">
              {counters.leases.toLocaleString()}+
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[#0A192F] dark:text-white uppercase tracking-wider">{t('stat_leases')}</p>
            <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mt-0.5">{t('stat_leases_sub')}</p>
          </div>

        </div>

      </div>
    </section>
  );
}
