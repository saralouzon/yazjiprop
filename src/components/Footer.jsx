import React from 'react';
import { ShieldCheck } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="bg-white dark:bg-[#070F1E] border-t border-[#D4AF37]/30 text-gray-600 dark:text-gray-400 pt-12 sm:pt-16 pb-12 transition-colors duration-300">
      <div className="container px-4 sm:px-6">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 mb-12 rtl:text-right">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo size="medium" />
            <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed max-w-sm">
              {t('footer_desc')}
            </p>
            <div className="flex items-center gap-2 text-xs text-[#9A7B38] dark:text-[#D4AF37] font-semibold">
              <ShieldCheck size={16} className="shrink-0" />
              <span>{t('footer_rera')}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-[#0A192F] dark:text-white font-bold text-xs sm:text-sm uppercase tracking-wider font-heading">{t('f_nav')}</h4>
            <ul className="space-y-2 text-xs sm:text-sm font-semibold">
              <li><a href="#hero" className="hover:text-[#D4AF37] transition-colors">{t('nav_home')}</a></li>
              <li><a href="#legacy" className="hover:text-[#D4AF37] transition-colors">{t('nav_legacy')}</a></li>
              <li><a href="#management" className="hover:text-[#D4AF37] transition-colors">{t('nav_services')}</a></li>
              <li><a href="#offplan" className="hover:text-[#D4AF37] transition-colors">{t('nav_offplan')}</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-3">
            <h4 className="text-[#0A192F] dark:text-white font-bold text-xs sm:text-sm uppercase tracking-wider font-heading">{t('f_landlord')}</h4>
            <ul className="space-y-2 text-xs sm:text-sm font-semibold">
              <li><a href="#list-property" className="hover:text-[#D4AF37] transition-colors">{t('nav_list_property')}</a></li>
              <li><a href="#management" className="hover:text-[#D4AF37] transition-colors">{t('s1_title')}</a></li>
              <li><a href="#management" className="hover:text-[#D4AF37] transition-colors">{t('s2_title')}</a></li>
              <li><a href="#management" className="hover:text-[#D4AF37] transition-colors">{t('s3_title')}</a></li>
              <li><a href="#contact" className="hover:text-[#D4AF37] transition-colors">{t('nav_contact')}</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-[#0A192F] dark:text-white font-bold text-xs sm:text-sm uppercase tracking-wider font-heading">{t('f_hq')}</h4>
            <p className="text-xs text-gray-600 dark:text-gray-300">Boulevard Plaza 1, Downtown Dubai</p>
            <p className="text-xs text-gray-600 dark:text-gray-300">Phone: +971 4 385 1985</p>
            <p className="text-xs text-gray-600 dark:text-gray-300">WhatsApp: +971 50 985 1985</p>
            <p className="text-xs text-gray-600 dark:text-gray-300">
              Email: <a href="mailto:saralouzon8@gmail.com" className="text-[#9A7B38] dark:text-[#D4AF37] hover:underline font-semibold">saralouzon8@gmail.com</a>
            </p>
          </div>

        </div>

        {/* Bottom Legal Copyright */}
        <div className="pt-8 border-t border-gray-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 gap-4 text-center sm:text-left">
          <p>© 1985 - {new Date().getFullYear()} Yazji Real Estate LLC. {t('f_rights')}</p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 font-semibold">
            <a href="#hero" className="hover:text-[#D4AF37]">{t('f_privacy')}</a>
            <a href="#hero" className="hover:text-[#D4AF37]">{t('f_terms')}</a>
            <a href="#hero" className="hover:text-[#D4AF37]">{t('f_license')}</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
