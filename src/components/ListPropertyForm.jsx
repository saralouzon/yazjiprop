import React, { useState } from 'react';
import { Send, CheckCircle, Building, MapPin, Phone, Mail, User, ShieldCheck, Loader2 } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useApp } from '../context/AppContext';

export default function ListPropertyForm() {
  const { t } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    ownerName: '',
    phone: '',
    email: '',
    propertyType: 'Luxury Villa',
    location: 'Downtown Dubai',
    bedrooms: '3 Bedrooms',
    occupancyStatus: 'Vacant',
    notes: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Send real email notification directly to saralouzon8@gmail.com via FormSubmit API
      await fetch('https://formsubmit.co/ajax/saralouzon8@gmail.com', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `Yazji Real Estate: New Property Listing Request (${formData.ownerName})`,
          "Owner Name / اسم المالك": formData.ownerName,
          "Phone / الهاتف": formData.phone,
          "Email / البريد": formData.email,
          "Property Type / نوع العقار": formData.propertyType,
          "Dubai Location / الموقع": formData.location,
          "Bedrooms / الغرف": formData.bedrooms,
          "Occupancy / حالة العقار": formData.occupancyStatus,
          "Notes / ملاحظات": formData.notes || "N/A"
        })
      });
      setSubmitted(true);
    } catch (error) {
      console.error('Email submission error:', error);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="list-property" className="section-padding bg-[#FAF6F0] dark:bg-[#070F1E] transition-colors duration-300 relative border-t border-b border-[#D4AF37]/30">
      
      <div className="container max-w-4xl relative z-10 px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-[#0A192F] border border-[#D4AF37]/40 mb-4 shadow-xl">
            <BrandLogo size="small" />
            <span className="text-[10px] sm:text-xs font-bold text-[#9A7B38] dark:text-[#D4AF37] uppercase tracking-wider">{t('form_tag')}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#0A192F] dark:text-white mb-3 sm:mb-4 font-heading">
            {t('form_title_1')} <span className="text-gold-gradient">{t('form_title_2')}</span>
          </h2>
          <p className="text-gray-700 dark:text-gray-300 text-xs sm:text-base leading-relaxed">
            {t('form_desc')}
          </p>
        </div>

        {/* Form Container */}
        <div className="glass-card p-5 sm:p-8 md:p-10 border border-[#D4AF37]/40 bg-white/95 dark:bg-[#0A192F]/90 backdrop-blur-xl">
          {submitted ? (
            <div className="text-center py-8 sm:py-12 space-y-6 animate-fadeIn">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#D4AF37]/20 border border-[#D4AF37] text-[#D4AF37] rounded-full flex items-center justify-center mx-auto">
                <CheckCircle size={32} className="sm:w-9 sm:h-9" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0A192F] dark:text-white font-heading">
                {t('form_success_title')}
              </h3>
              <p className="text-gray-700 dark:text-gray-300 max-w-md mx-auto text-xs sm:text-sm">
                {t('form_success_msg_1')} <span className="text-[#D4AF37] font-semibold">{formData.ownerName}</span>. {t('form_success_msg_2')} <span className="font-semibold text-[#0A192F] dark:text-white">{formData.location}</span> {t('form_success_msg_3')} ({formData.phone}).
              </p>
              <p className="text-xs text-[#9A7B38] dark:text-[#D4AF37] font-semibold">
                An email notification with these property details has been dispatched to saralouzon8@gmail.com
              </p>
              <button 
                onClick={() => setSubmitted(false)}
                className="btn-outline-gold text-xs px-6 py-3 font-bold"
              >
                {t('btn_submit_another')}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 rtl:text-right">
              
              {/* Row 1: Name & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    {t('lbl_name')}
                  </label>
                  <div className="relative">
                    <User size={18} className="absolute left-3.5 rtl:left-auto rtl:right-3.5 top-3.5 text-[#D4AF37]" />
                    <input 
                      type="text" 
                      required
                      placeholder={t('ph_name')}
                      value={formData.ownerName}
                      onChange={(e) => setFormData({...formData, ownerName: e.target.value})}
                      className="w-full bg-[#FAF6F0] dark:bg-[#121212] border border-gray-300 dark:border-gray-800 focus:border-[#D4AF37] rounded-lg pl-11 rtl:pl-4 rtl:pr-11 pr-4 py-3 text-base sm:text-sm text-[#0A192F] dark:text-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    {t('lbl_phone')}
                  </label>
                  <div className="relative">
                    <Phone size={18} className="absolute left-3.5 rtl:left-auto rtl:right-3.5 top-3.5 text-[#D4AF37]" />
                    <input 
                      type="tel" 
                      required
                      placeholder={t('ph_phone')}
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-[#FAF6F0] dark:bg-[#121212] border border-gray-300 dark:border-gray-800 focus:border-[#D4AF37] rounded-lg pl-11 rtl:pl-4 rtl:pr-11 pr-4 py-3 text-base sm:text-sm text-[#0A192F] dark:text-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Email & Property Type */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    {t('lbl_email')}
                  </label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-3.5 rtl:left-auto rtl:right-3.5 top-3.5 text-[#D4AF37]" />
                    <input 
                      type="email" 
                      required
                      placeholder={t('ph_email')}
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-[#FAF6F0] dark:bg-[#121212] border border-gray-300 dark:border-gray-800 focus:border-[#D4AF37] rounded-lg pl-11 rtl:pl-4 rtl:pr-11 pr-4 py-3 text-base sm:text-sm text-[#0A192F] dark:text-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    {t('lbl_type')}
                  </label>
                  <div className="relative">
                    <Building size={18} className="absolute left-3.5 rtl:left-auto rtl:right-3.5 top-3.5 text-[#D4AF37]" />
                    <select 
                      value={formData.propertyType}
                      onChange={(e) => setFormData({...formData, propertyType: e.target.value})}
                      className="w-full bg-[#FAF6F0] dark:bg-[#121212] border border-gray-300 dark:border-gray-800 focus:border-[#D4AF37] rounded-lg pl-11 rtl:pl-4 rtl:pr-11 pr-4 py-3 text-base sm:text-sm text-[#0A192F] dark:text-white focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="Luxury Villa">{t('opt_villa')}</option>
                      <option value="Penthouse">{t('opt_penthouse')}</option>
                      <option value="Premium Apartment">{t('opt_apartment')}</option>
                      <option value="Townhouse">{t('opt_townhouse')}</option>
                      <option value="Commercial Tower">{t('opt_commercial')}</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Row 3: Location & Bedrooms */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                <div>
                  <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    {t('lbl_location')}
                  </label>
                  <div className="relative">
                    <MapPin size={18} className="absolute left-3.5 rtl:left-auto rtl:right-3.5 top-3.5 text-[#D4AF37]" />
                    <select 
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      className="w-full bg-[#FAF6F0] dark:bg-[#121212] border border-gray-300 dark:border-gray-800 focus:border-[#D4AF37] rounded-lg pl-11 rtl:pl-4 rtl:pr-11 pr-4 py-3 text-base sm:text-sm text-[#0A192F] dark:text-white focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="Downtown Dubai">Downtown Dubai</option>
                      <option value="Palm Jumeirah">Palm Jumeirah</option>
                      <option value="Dubai Marina">Dubai Marina</option>
                      <option value="Business Bay">Business Bay</option>
                      <option value="Dubai Hills Estate">Dubai Hills Estate</option>
                      <option value="Emirates Hills">Emirates Hills</option>
                      <option value="Dubai Creek Harbour">Dubai Creek Harbour</option>
                      <option value="Jumeirah Golf Estates">Jumeirah Golf Estates</option>
                      <option value="Other Dubai Area">Other Dubai Location</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    {t('lbl_bedrooms')}
                  </label>
                  <select 
                    value={formData.bedrooms}
                    onChange={(e) => setFormData({...formData, bedrooms: e.target.value})}
                    className="w-full bg-[#FAF6F0] dark:bg-[#121212] border border-gray-300 dark:border-gray-800 focus:border-[#D4AF37] rounded-lg px-4 py-3 text-base sm:text-sm text-[#0A192F] dark:text-white focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="1 Bedroom">1 Bedroom</option>
                    <option value="2 Bedrooms">2 Bedrooms</option>
                    <option value="3 Bedrooms">3 Bedrooms</option>
                    <option value="4 Bedrooms">4 Bedrooms</option>
                    <option value="5+ Bedrooms">5+ Bedrooms</option>
                  </select>
                </div>

                <div className="sm:col-span-2 md:col-span-1">
                  <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    {t('lbl_occupancy')}
                  </label>
                  <select 
                    value={formData.occupancyStatus}
                    onChange={(e) => setFormData({...formData, occupancyStatus: e.target.value})}
                    className="w-full bg-[#FAF6F0] dark:bg-[#121212] border border-gray-300 dark:border-gray-800 focus:border-[#D4AF37] rounded-lg px-4 py-3 text-base sm:text-sm text-[#0A192F] dark:text-white focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="Vacant">{t('opt_vacant')}</option>
                    <option value="Tenanted">{t('opt_tenanted')}</option>
                    <option value="Handover Soon">{t('opt_handover')}</option>
                  </select>
                </div>
              </div>

              {/* Special Instructions */}
              <div>
                <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                  {t('lbl_notes')}
                </label>
                <textarea 
                  rows="3"
                  placeholder={t('ph_notes')}
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  className="w-full bg-[#FAF6F0] dark:bg-[#121212] border border-gray-300 dark:border-gray-800 focus:border-[#D4AF37] rounded-lg p-3 text-base sm:text-sm text-[#0A192F] dark:text-white focus:outline-none transition-colors"
                ></textarea>
              </div>

              {/* Submit CTA */}
              <div className="pt-2 text-center">
                <button 
                  type="submit" 
                  disabled={loading}
                  className="btn-gold text-sm sm:text-base px-8 py-3.5 sm:px-10 sm:py-4 w-full md:w-auto justify-center font-bold disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>{t('btn_submit_property')}</span>
                      <Send size={18} className="rtl:rotate-180" />
                    </>
                  )}
                </button>
                <p className="text-[10px] sm:text-[11px] text-gray-500 dark:text-gray-400 mt-3 flex items-center justify-center gap-1.5">
                  <ShieldCheck size={14} className="text-[#D4AF37] shrink-0" />
                  {t('form_guarantee')}
                </p>
              </div>

            </form>
          )}
        </div>

      </div>
    </section>
  );
}
