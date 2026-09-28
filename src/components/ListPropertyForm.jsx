import React, { useState } from 'react';
import { Send, CheckCircle, Building, MapPin, Phone, Mail, User, ShieldCheck } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function ListPropertyForm() {
  const [submitted, setSubmitted] = useState(false);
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

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="list-property" className="section-padding bg-[#070F1E] relative border-t border-b border-[#D4AF37]/30">
      
      {/* Subtle Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container max-w-4xl relative z-10 px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A192F] border border-[#D4AF37]/40 mb-4 shadow-xl">
            <BrandLogo size="small" />
            <span className="text-[10px] sm:text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Dubai Landlord Portal</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-3 sm:mb-4 font-heading">
            List Your Property <span className="text-gold-gradient">With Yazji</span>
          </h2>
          <p className="text-gray-300 text-xs sm:text-base leading-relaxed">
            Submit your apartment, villa, penthouse, or commercial asset details to receive an executive rental evaluation and comprehensive asset management proposal within 2 hours.
          </p>
        </div>

        {/* Form Container */}
        <div className="glass-card p-5 sm:p-8 md:p-10 border border-[#D4AF37]/40 bg-[#0A192F]/90 backdrop-blur-xl">
          {submitted ? (
            <div className="text-center py-8 sm:py-12 space-y-6 animate-fadeIn">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#D4AF37]/20 border border-[#D4AF37] text-[#D4AF37] rounded-full flex items-center justify-center mx-auto">
                <CheckCircle size={32} className="sm:w-9 sm:h-9" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
                Property Valuation Request Received
              </h3>
              <p className="text-gray-300 max-w-md mx-auto text-xs sm:text-sm">
                Thank you, <span className="text-[#D4AF37] font-semibold">{formData.ownerName}</span>. Our Senior Asset Manager for <span className="text-white font-semibold">{formData.location}</span> will reach out shortly via phone ({formData.phone}).
              </p>
              <button 
                onClick={() => setSubmitted(false)}
                className="btn-outline-gold text-xs px-6 py-3"
              >
                Submit Another Property
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              
              {/* Row 1: Name & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                    Property Owner Full Name *
                  </label>
                  <div className="relative">
                    <User size={18} className="absolute left-3.5 top-3.5 text-[#D4AF37]" />
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. H.E. Sheikh Rashid Al Nuaimi"
                      value={formData.ownerName}
                      onChange={(e) => setFormData({...formData, ownerName: e.target.value})}
                      className="w-full bg-[#121212] border border-gray-800 focus:border-[#D4AF37] rounded-lg pl-11 pr-4 py-3 text-base sm:text-sm text-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <div className="relative">
                    <Phone size={18} className="absolute left-3.5 top-3.5 text-[#D4AF37]" />
                    <input 
                      type="tel" 
                      required
                      placeholder="+971 50 123 4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-[#121212] border border-gray-800 focus:border-[#D4AF37] rounded-lg pl-11 pr-4 py-3 text-base sm:text-sm text-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Email & Property Type */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-3.5 top-3.5 text-[#D4AF37]" />
                    <input 
                      type="email" 
                      required
                      placeholder="owner@example.ae"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-[#121212] border border-gray-800 focus:border-[#D4AF37] rounded-lg pl-11 pr-4 py-3 text-base sm:text-sm text-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                    Property Type *
                  </label>
                  <div className="relative">
                    <Building size={18} className="absolute left-3.5 top-3.5 text-[#D4AF37]" />
                    <select 
                      value={formData.propertyType}
                      onChange={(e) => setFormData({...formData, propertyType: e.target.value})}
                      className="w-full bg-[#121212] border border-gray-800 focus:border-[#D4AF37] rounded-lg pl-11 pr-4 py-3 text-base sm:text-sm text-white focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="Luxury Villa">Luxury Villa / Mansion</option>
                      <option value="Penthouse">Penthouse / Sky Villa</option>
                      <option value="Premium Apartment">Premium Apartment</option>
                      <option value="Townhouse">Townhouse</option>
                      <option value="Commercial Tower">Commercial Office / Building</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Row 3: Location & Bedrooms */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                <div>
                  <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                    Prime Location in Dubai *
                  </label>
                  <div className="relative">
                    <MapPin size={18} className="absolute left-3.5 top-3.5 text-[#D4AF37]" />
                    <select 
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      className="w-full bg-[#121212] border border-gray-800 focus:border-[#D4AF37] rounded-lg pl-11 pr-4 py-3 text-base sm:text-sm text-white focus:outline-none transition-colors cursor-pointer"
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
                  <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                    Bedrooms / Layout
                  </label>
                  <select 
                    value={formData.bedrooms}
                    onChange={(e) => setFormData({...formData, bedrooms: e.target.value})}
                    className="w-full bg-[#121212] border border-gray-800 focus:border-[#D4AF37] rounded-lg px-4 py-3 text-base sm:text-sm text-white focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="1 Bedroom">1 Bedroom</option>
                    <option value="2 Bedrooms">2 Bedrooms</option>
                    <option value="3 Bedrooms">3 Bedrooms</option>
                    <option value="4 Bedrooms">4 Bedrooms</option>
                    <option value="5+ Bedrooms">5+ Bedrooms / Estate</option>
                  </select>
                </div>

                <div className="sm:col-span-2 md:col-span-1">
                  <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                    Current Occupancy
                  </label>
                  <select 
                    value={formData.occupancyStatus}
                    onChange={(e) => setFormData({...formData, occupancyStatus: e.target.value})}
                    className="w-full bg-[#121212] border border-gray-800 focus:border-[#D4AF37] rounded-lg px-4 py-3 text-base sm:text-sm text-white focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="Vacant">Vacant (Ready to Lease)</option>
                    <option value="Tenanted">Tenanted (Transfer Management)</option>
                    <option value="Handover Soon">Handover Coming Soon</option>
                  </select>
                </div>
              </div>

              {/* Special Instructions */}
              <div>
                <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                  Additional Asset Notes (Optional)
                </label>
                <textarea 
                  rows="3"
                  placeholder="e.g. Upgraded interior finishes, private pool, high floor, expected rental expectation..."
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  className="w-full bg-[#121212] border border-gray-800 focus:border-[#D4AF37] rounded-lg p-3 text-base sm:text-sm text-white focus:outline-none transition-colors"
                ></textarea>
              </div>

              {/* Submit CTA */}
              <div className="pt-2 text-center">
                <button type="submit" className="btn-gold text-sm sm:text-base px-8 py-3.5 sm:px-10 sm:py-4 w-full md:w-auto justify-center">
                  <span>Submit Property For Asset Management</span>
                  <Send size={18} />
                </button>
                <p className="text-[10px] sm:text-[11px] text-gray-400 mt-3 flex items-center justify-center gap-1.5">
                  <ShieldCheck size={14} className="text-[#D4AF37] shrink-0" />
                  100% Confidential • RERA Registered Governance • Fast 2-Hour Response
                </p>
              </div>

            </form>
          )}
        </div>

      </div>
    </section>
  );
}
