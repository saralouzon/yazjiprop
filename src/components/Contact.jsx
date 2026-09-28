import React from 'react';
import { MapPin, Phone, Mail, Clock, Send, Shield, Globe } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-[#0A192F] relative">
      <div className="container px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="badge-gold mb-3 sm:mb-4">Executive Contact & Headquarters</span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-3 sm:mb-4 font-heading">
            Get In Touch With <span className="text-gold-gradient">Our Advisory Desk</span>
          </h2>
          <p className="text-gray-300 text-xs sm:text-base leading-relaxed">
            Visit our corporate offices in Downtown Dubai or contact our dedicated asset management directors directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
          
          {/* Left Info Panel */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="glass-card p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pb-6 border-b border-white/10">
                <BrandLogo size="medium" />
                <div className="border-t sm:border-t-0 sm:border-l border-[#D4AF37]/30 pt-2 sm:pt-0 sm:pl-3">
                  <h3 className="text-base font-bold text-white font-heading">Yazji Real Estate</h3>
                  <p className="text-[10px] text-[#D4AF37] uppercase font-semibold tracking-wider">Established 1985 • Dubai, UAE</p>
                </div>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex gap-3 sm:gap-4 items-start">
                  <div className="p-2.5 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-white">Headquarters Address</p>
                    <p className="text-gray-300">Boulevard Plaza Tower 1, Level 22, Downtown Dubai, United Arab Emirates</p>
                  </div>
                </div>

                <div className="flex gap-3 sm:gap-4 items-start">
                  <div className="p-2.5 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-white">Direct Advisory Phone</p>
                    <p className="text-gray-300">+971 4 385 1985 / +971 50 985 1985</p>
                  </div>
                </div>

                <div className="flex gap-3 sm:gap-4 items-start">
                  <div className="p-2.5 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-white">Official Email</p>
                    <p className="text-gray-300">info@yazjirealestate.com</p>
                  </div>
                </div>

                <div className="flex gap-3 sm:gap-4 items-start">
                  <div className="p-2.5 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-white">Office Hours</p>
                    <p className="text-gray-300">Monday – Saturday: 9:00 AM – 7:00 PM GST</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Stylized Dark Map Placeholder */}
            <div className="glass-card p-4 text-center overflow-hidden relative group">
              <div className="h-44 sm:h-48 rounded-lg bg-[#070F1E] border border-[#D4AF37]/30 flex flex-col items-center justify-center p-4 sm:p-6 relative">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:16px_16px]"></div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37] flex items-center justify-center mb-2 sm:mb-3 animate-bounce">
                  <MapPin size={20} className="sm:w-6 sm:h-6" />
                </div>
                <p className="text-xs sm:text-sm font-bold text-white">Downtown Dubai • Boulevard Plaza</p>
                <p className="text-[10px] sm:text-xs text-gray-400 mt-1">25.1972° N, 55.2744° E</p>
              </div>
            </div>

          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7 glass-card p-6 sm:p-8 md:p-10 border border-[#D4AF37]/30 bg-[#121212]/90">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 font-heading">
              Direct Advisory Inquiry
            </h3>
            <p className="text-xs text-gray-400 mb-6">
              Send a confidential note to our executive directors regarding your property portfolio or off-plan investment requirements.
            </p>

            <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for reaching out to Yazji Real Estate HQ. Our executive desk will contact you shortly.'); }} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Your Full Name *</label>
                  <input type="text" required placeholder="Full Name" className="w-full bg-[#070F1E] border border-gray-800 focus:border-[#D4AF37] rounded-lg p-3 text-base sm:text-sm text-white focus:outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Phone Number *</label>
                  <input type="tel" required placeholder="+971 50 000 0000" className="w-full bg-[#070F1E] border border-gray-800 focus:border-[#D4AF37] rounded-lg p-3 text-base sm:text-sm text-white focus:outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Email Address *</label>
                <input type="email" required placeholder="your.name@domain.com" className="w-full bg-[#070F1E] border border-gray-800 focus:border-[#D4AF37] rounded-lg p-3 text-base sm:text-sm text-white focus:outline-none" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Topic of Discussion</label>
                <select className="w-full bg-[#070F1E] border border-gray-800 focus:border-[#D4AF37] rounded-lg p-3 text-base sm:text-sm text-white focus:outline-none">
                  <option value="Asset Management">Landlord Asset Management Proposal</option>
                  <option value="Off-Plan Advisory">Off-Plan Allocation Advisory</option>
                  <option value="General Corporate">General Corporate Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Message</label>
                <textarea rows="4" required placeholder="Describe your asset management needs or investment scope..." className="w-full bg-[#070F1E] border border-gray-800 focus:border-[#D4AF37] rounded-lg p-3 text-base sm:text-sm text-white focus:outline-none"></textarea>
              </div>

              <button type="submit" className="btn-gold w-full justify-center text-sm py-3.5">
                <span>Send Message to HQ</span>
                <Send size={16} />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
