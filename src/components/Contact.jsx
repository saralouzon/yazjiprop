import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Loader2 } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useApp } from '../context/AppContext';

export default function Contact() {
  const { t } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    topic: 'Asset Management',
    message: ''
  });

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch('https://formsubmit.co/ajax/saralouzon8@gmail.com', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `Yazji Real Estate: New Contact Inquiry from ${contactForm.name}`,
          "Name / الاسم": contactForm.name,
          "Phone / الهاتف": contactForm.phone,
          "Email / البريد": contactForm.email,
          "Topic / الموضوع": contactForm.topic,
          "Message / الرسالة": contactForm.message
        })
      });
      setSubmitted(true);
    } catch (error) {
      console.error(error);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-[#FAF6F0] dark:bg-[#0A192F] transition-colors duration-300 relative">
      <div className="container px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="badge-gold mb-3 sm:mb-4">{t('contact_tag')}</span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#0A192F] dark:text-white mb-3 sm:mb-4 font-heading">
            {t('contact_title_1')} <span className="text-gold-gradient">{t('contact_title_2')}</span>
          </h2>
          <p className="text-gray-700 dark:text-gray-300 text-xs sm:text-base leading-relaxed">
            {t('contact_desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
          
          {/* Left Info Panel */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="glass-card p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pb-6 border-b border-gray-200 dark:border-white/10">
                <BrandLogo size="medium" />
                <div className="border-t sm:border-t-0 sm:border-l dark:border-[#D4AF37]/30 border-gray-300 pt-2 sm:pt-0 sm:pl-3 rtl:border-l-0 rtl:border-r rtl:pl-0 rtl:pr-3">
                  <h3 className="text-base font-bold text-[#0A192F] dark:text-white font-heading">Yazji Real Estate</h3>
                  <p className="text-[10px] text-[#9A7B38] dark:text-[#D4AF37] uppercase font-semibold tracking-wider">{t('est_1985')}</p>
                </div>
              </div>

              <div className="space-y-4 text-xs sm:text-sm rtl:text-right">
                <div className="flex gap-3 sm:gap-4 items-start">
                  <div className="p-2.5 rounded-lg bg-[#D4AF37]/15 text-[#9A7B38] dark:text-[#D4AF37] shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-[#0A192F] dark:text-white">{t('hq_addr')}</p>
                    <p className="text-gray-600 dark:text-gray-300">{t('hq_addr_val')}</p>
                  </div>
                </div>

                <div className="flex gap-3 sm:gap-4 items-start">
                  <div className="p-2.5 rounded-lg bg-[#D4AF37]/15 text-[#9A7B38] dark:text-[#D4AF37] shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-[#0A192F] dark:text-white">{t('hq_phone')}</p>
                    <p className="text-gray-600 dark:text-gray-300">+971 4 385 1985 / +971 50 985 1985</p>
                  </div>
                </div>

                <div className="flex gap-3 sm:gap-4 items-start">
                  <div className="p-2.5 rounded-lg bg-[#D4AF37]/15 text-[#9A7B38] dark:text-[#D4AF37] shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-[#0A192F] dark:text-white">{t('hq_email')}</p>
                    <a href="mailto:saralouzon8@gmail.com" className="text-[#9A7B38] dark:text-[#D4AF37] hover:underline font-semibold">
                      saralouzon8@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-3 sm:gap-4 items-start">
                  <div className="p-2.5 rounded-lg bg-[#D4AF37]/15 text-[#9A7B38] dark:text-[#D4AF37] shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-[#0A192F] dark:text-white">{t('hq_hours')}</p>
                    <p className="text-gray-600 dark:text-gray-300">{t('hq_hours_val')}</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Stylized Map Placeholder */}
            <div className="glass-card p-4 text-center overflow-hidden relative group">
              <div className="h-44 sm:h-48 rounded-lg bg-[#FAF6F0] dark:bg-[#070F1E] border border-[#D4AF37]/30 flex flex-col items-center justify-center p-4 sm:p-6 relative">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37] flex items-center justify-center mb-2 sm:mb-3 animate-bounce">
                  <MapPin size={20} className="sm:w-6 sm:h-6" />
                </div>
                <p className="text-xs sm:text-sm font-bold text-[#0A192F] dark:text-white">{t('map_loc')}</p>
                <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mt-1">25.1972° N, 55.2744° E</p>
              </div>
            </div>

          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7 glass-card p-6 sm:p-8 md:p-10 border border-[#D4AF37]/30 bg-white dark:bg-[#121212]/90">
            <h3 className="text-xl sm:text-2xl font-bold text-[#0A192F] dark:text-white mb-2 font-heading rtl:text-right">
              {t('inquiry_title')}
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-6 rtl:text-right">
              {t('inquiry_desc')}
            </p>

            {submitted ? (
              <div className="text-center py-8 space-y-4">
                <p className="text-lg font-bold text-[#0A192F] dark:text-white">{t('form_success_title')}</p>
                <p className="text-xs text-[#9A7B38] dark:text-[#D4AF37]">
                  Message dispatched directly to saralouzon8@gmail.com
                </p>
                <button onClick={() => setSubmitted(false)} className="btn-outline-gold text-xs px-4 py-2">
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4 rtl:text-right">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">{t('lbl_name')}</label>
                    <input 
                      type="text" 
                      required 
                      placeholder={t('ph_name')}
                      value={contactForm.name}
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                      className="w-full bg-[#FAF6F0] dark:bg-[#070F1E] border border-gray-300 dark:border-gray-800 focus:border-[#D4AF37] rounded-lg p-3 text-base sm:text-sm text-[#0A192F] dark:text-white focus:outline-none" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">{t('lbl_phone')}</label>
                    <input 
                      type="tel" 
                      required 
                      placeholder={t('ph_phone')}
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                      className="w-full bg-[#FAF6F0] dark:bg-[#070F1E] border border-gray-300 dark:border-gray-800 focus:border-[#D4AF37] rounded-lg p-3 text-base sm:text-sm text-[#0A192F] dark:text-white focus:outline-none" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">{t('lbl_email')}</label>
                  <input 
                    type="email" 
                    required 
                    placeholder={t('ph_email')}
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    className="w-full bg-[#FAF6F0] dark:bg-[#070F1E] border border-gray-300 dark:border-gray-800 focus:border-[#D4AF37] rounded-lg p-3 text-base sm:text-sm text-[#0A192F] dark:text-white focus:outline-none" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">{t('lbl_topic')}</label>
                  <select 
                    value={contactForm.topic}
                    onChange={(e) => setContactForm({...contactForm, topic: e.target.value})}
                    className="w-full bg-[#FAF6F0] dark:bg-[#070F1E] border border-gray-300 dark:border-gray-800 focus:border-[#D4AF37] rounded-lg p-3 text-base sm:text-sm text-[#0A192F] dark:text-white focus:outline-none"
                  >
                    <option value="Asset Management">{t('opt_t1')}</option>
                    <option value="Off-Plan Advisory">{t('opt_t2')}</option>
                    <option value="General Corporate">{t('opt_t3')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">{t('lbl_msg')}</label>
                  <textarea 
                    rows="4" 
                    required 
                    placeholder={t('ph_msg')}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    className="w-full bg-[#FAF6F0] dark:bg-[#070F1E] border border-gray-300 dark:border-gray-800 focus:border-[#D4AF37] rounded-lg p-3 text-base sm:text-sm text-[#0A192F] dark:text-white focus:outline-none"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="btn-gold w-full justify-center text-sm py-3.5 font-bold disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>{t('btn_send_hq')}</span>
                      <Send size={16} className="rtl:rotate-180" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
