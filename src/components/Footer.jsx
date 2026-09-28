import React from 'react';
import { ShieldCheck, Phone, Mail, MapPin } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Footer() {
  return (
    <footer className="bg-[#070F1E] border-t border-[#D4AF37]/30 text-gray-400 pt-12 sm:pt-16 pb-12">
      <div className="container px-4 sm:px-6">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo size="medium" />
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-sm">
              Yazji Real Estate (Established 1985) is Dubai's premier corporate identity and asset management portal. Providing high-net-worth landlords and property owners hands-free management, Ejari compliance, and yield optimization.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-semibold">
              <ShieldCheck size={16} />
              <span>RERA Registered & Dubai Land Department Compliant</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs sm:text-sm uppercase tracking-wider font-heading">Navigation</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><a href="#hero" className="hover:text-[#D4AF37] transition-colors">Home</a></li>
              <li><a href="#legacy" className="hover:text-[#D4AF37] transition-colors">40-Year Legacy</a></li>
              <li><a href="#management" className="hover:text-[#D4AF37] transition-colors">Asset Management</a></li>
              <li><a href="#offplan" className="hover:text-[#D4AF37] transition-colors">Off-Plan Advisory</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs sm:text-sm uppercase tracking-wider font-heading">Landlord Hub</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><a href="#list-property" className="hover:text-[#D4AF37] transition-colors">List Your Property</a></li>
              <li><a href="#management" className="hover:text-[#D4AF37] transition-colors">Tenant Vetting</a></li>
              <li><a href="#management" className="hover:text-[#D4AF37] transition-colors">Ejari Registration</a></li>
              <li><a href="#management" className="hover:text-[#D4AF37] transition-colors">Facility Maintenance</a></li>
              <li><a href="#contact" className="hover:text-[#D4AF37] transition-colors">Executive Desk</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-[#FFFFFF] text-xs sm:text-sm uppercase tracking-wider font-heading">Headquarters</h4>
            <p className="text-xs text-gray-300">Boulevard Plaza 1, Downtown Dubai</p>
            <p className="text-xs text-gray-300">Phone: +971 4 385 1985</p>
            <p className="text-xs text-gray-300">WhatsApp: +971 50 985 1985</p>
            <p className="text-xs text-gray-300">Email: info@yazjirealestate.com</p>
          </div>

        </div>

        {/* Bottom Legal Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] sm:text-xs text-gray-400 gap-4 text-center sm:text-left">
          <p>© 1985 - {new Date().getFullYear()} Yazji Real Estate LLC. All Rights Reserved.</p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <a href="#hero" className="hover:text-white">Privacy Policy</a>
            <a href="#hero" className="hover:text-white">Terms of Governance</a>
            <a href="#hero" className="hover:text-white">RERA License: #1985-UAE</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
