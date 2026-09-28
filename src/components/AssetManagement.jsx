import React from 'react';
import { UserCheck, FileCheck2, Wrench, Wallet, TrendingUp, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AssetManagement() {
  const { t } = useApp();

  const services = [
    {
      icon: <UserCheck className="w-7 h-7 text-[#D4AF37]" />,
      title: t('s1_title'),
      description: t('s1_desc')
    },
    {
      icon: <FileCheck2 className="w-7 h-7 text-[#D4AF37]" />,
      title: t('s2_title'),
      description: t('s2_desc')
    },
    {
      icon: <Wrench className="w-7 h-7 text-[#D4AF37]" />,
      title: t('s3_title'),
      description: t('s3_desc')
    },
    {
      icon: <Wallet className="w-7 h-7 text-[#D4AF37]" />,
      title: t('s4_title'),
      description: t('s4_desc')
    },
    {
      icon: <TrendingUp className="w-7 h-7 text-[#D4AF37]" />,
      title: t('s5_title'),
      description: t('s5_desc')
    },
    {
      icon: <Shield className="w-7 h-7 text-[#D4AF37]" />,
      title: t('s6_title'),
      description: t('s6_desc')
    }
  ];

  return (
    <section id="management" className="section-padding bg-[#FAF6F0] dark:bg-[#0A192F] transition-colors duration-300 relative">
      <div className="container px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="badge-gold mb-3 sm:mb-4">{t('services_tag')}</span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#0A192F] dark:text-white mb-4 font-heading">
            {t('services_title_1')} <span className="text-gold-gradient">{t('services_title_2')}</span>
          </h2>
          <p className="text-gray-700 dark:text-gray-300 text-xs sm:text-base leading-relaxed">
            {t('services_desc')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {services.map((srv, idx) => (
            <div key={idx} className="glass-card p-6 sm:p-8 group hover:border-[#D4AF37] transition-all rtl:text-right">
              <div className="p-3.5 rounded-xl bg-white dark:bg-[#070F1E] border border-[#D4AF37]/30 w-fit mb-5 group-hover:scale-110 transition-transform">
                {srv.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0A192F] dark:text-white mb-2 sm:mb-3 font-heading group-hover:text-[#D4AF37] transition-colors">
                {srv.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {srv.description}
              </p>
            </div>
          ))}
        </div>

        {/* Guarantee Banner */}
        <div className="glass-card p-6 sm:p-10 border-l-4 border-l-[#D4AF37] rtl:border-l-0 rtl:border-r-4 rtl:border-r-[#D4AF37] bg-white dark:bg-gradient-to-r dark:from-[#121212] dark:via-[#0A192F] dark:to-[#070F1E]">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8">
            <div className="space-y-2 rtl:text-right">
              <span className="text-[10px] sm:text-xs uppercase font-bold tracking-widest text-[#9A7B38] dark:text-[#D4AF37]">{t('promise_tag')}</span>
              <h3 className="text-lg sm:text-2xl font-bold text-[#0A192F] dark:text-white font-heading">
                {t('promise_title')}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 max-w-2xl">
                {t('promise_desc')}
              </p>
            </div>

            <a href="#list-property" className="btn-gold shrink-0 text-xs sm:text-sm py-3.5 px-6 font-bold w-full sm:w-auto justify-center">
              <span>{t('promise_btn')}</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
