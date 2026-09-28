import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function OffPlanBrokerage() {
  const { t } = useApp();

  const developers = [
    { name: "EMAAR Properties", highlight: "Downtown & Dubai Creek Allocation" },
    { name: "DAMAC Properties", highlight: "Luxury Waterfront & Golf Estates" },
    { name: "NAKHEEL", highlight: "Palm Jumeirah & Islands Private Desk" },
    { name: "MERAAS / Dubai Holding", highlight: "City Walk & Bluewaters Residences" },
    { name: "SELECT GROUP", highlight: "Marina Masterpiece Developments" },
    { name: "SOBHA REALTY", highlight: "Sobha Hartland Sanctuary Units" }
  ];

  return (
    <section id="offplan" className="section-padding bg-[#FAF6F0] dark:bg-[#0A192F] transition-colors duration-300 relative overflow-hidden">
      <div className="container px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="badge-gold mb-3 sm:mb-4">{t('offplan_tag')}</span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#0A192F] dark:text-white mb-4 font-heading">
            {t('offplan_title_1')} <span className="text-gold-gradient">{t('offplan_title_2')}</span>
          </h2>
          <p className="text-gray-700 dark:text-gray-300 text-xs sm:text-base leading-relaxed">
            {t('offplan_desc')}
          </p>
        </div>

        {/* Developer Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {developers.map((dev, idx) => (
            <div key={idx} className="glass-card p-6 border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all group rtl:text-right">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold tracking-widest text-[#9A7B38] dark:text-[#D4AF37] uppercase">{t('dev_partner')}</span>
                <Sparkles size={16} className="text-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#0A192F] dark:text-white font-heading mb-1 group-hover:text-gold-gradient transition-colors">
                {dev.name}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                {dev.highlight}
              </p>
            </div>
          ))}
        </div>

        {/* Advisory Services Card */}
        <div className="glass-card p-6 sm:p-10 md:p-12 bg-white dark:bg-gradient-to-r dark:from-[#121212] dark:via-[#070F1E] dark:to-[#0A192F] grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-3 sm:space-y-4 rtl:text-right">
            <span className="badge-gold">{t('advisory_tag')}</span>
            <h3 className="text-xl sm:text-3xl font-bold text-[#0A192F] dark:text-white font-heading">
              {t('advisory_title')}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              {t('advisory_desc')}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-bold text-gray-800 dark:text-gray-200">
                <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0" />
                {t('adv_c1')}
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-gray-800 dark:text-gray-200">
                <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0" />
                {t('adv_c2')}
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-gray-800 dark:text-gray-200">
                <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0" />
                {t('adv_c3')}
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-gray-800 dark:text-gray-200">
                <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0" />
                {t('adv_c4')}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 text-center lg:text-right rtl:lg:text-left">
            <a href="#contact" className="btn-gold text-xs sm:text-sm px-6 py-3.5 w-full sm:w-auto inline-flex justify-center font-bold">
              {t('btn_request_offplan')}
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
