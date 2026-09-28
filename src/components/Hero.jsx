import React, { useEffect, useState } from 'react';
import { ArrowRight, Shield, Award, Building2, TrendingUp } from 'lucide-react';
import skylineImg from '../assets/dubai_skyline.png';
import BrandLogo from './BrandLogo';

export default function Hero() {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Smooth parallax on desktop, disabled on small mobile screens for performance
      if (window.innerWidth > 768) {
        setOffsetY(window.scrollY * 0.35);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="hero" className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden bg-[#0A192F]">
      
      {/* Parallax Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 transition-transform duration-75 scale-105"
        style={{ 
          backgroundImage: `url(${skylineImg})`,
          transform: `translateY(${offsetY}px)`
        }}
      >
        {/* Dark Luxury Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070F1E] via-[#0A192F]/90 to-[#070F1E]/90 sm:via-[#0A192F]/80"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#070F1E]/70 via-transparent to-[#070F1E]"></div>
      </div>

      {/* Decorative Gold Ambient Glows */}
      <div className="absolute top-1/4 left-5 w-72 h-72 sm:w-96 sm:h-96 bg-[#D4AF37]/10 rounded-full filter blur-[100px] pointer-events-none"></div>

      {/* Content Container */}
      <div className="container relative z-10 text-center max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Professional Brand Logo Header Badge */}
        <div className="inline-flex items-center gap-3 px-4 py-2 sm:px-6 sm:py-2.5 rounded-full bg-[#0A192F]/90 border border-[#D4AF37]/40 shadow-2xl mb-6 sm:mb-8 backdrop-blur-md max-w-full">
          <BrandLogo size="small" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-ping shrink-0"></span>
          <span className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-wider text-gray-200 uppercase truncate">
            Four Decades of Dubai Real Estate Supremacy • <span className="text-[#D4AF37]">Est. 1985</span>
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4 sm:mb-6 font-heading tracking-tight">
          Yazji Real Estate — <br />
          <span className="text-gold-gradient">
            Trusted Property & Asset Management
          </span> <br />
          <span className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-light italic text-gray-300 font-serif">
            Since 1985
          </span>
        </h1>

        {/* Sub-headline */}
        <p className="text-sm sm:text-base md:text-xl text-gray-300 max-w-3xl mx-auto mb-8 sm:mb-10 font-normal leading-relaxed">
          Empowering Dubai property owners, institutional landlords, and international investors with end-to-end asset management, Ejari legal governance, 24/7 facility care, and yield optimization.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mb-12 sm:mb-16">
          <a href="#list-property" className="btn-gold text-sm sm:text-base px-6 py-3.5 sm:px-8 sm:py-4 pulse-glow w-full sm:w-auto justify-center">
            <span>List Your Property With Us</span>
            <ArrowRight size={18} />
          </a>

          <a href="#management" className="btn-outline-gold text-sm sm:text-base px-6 py-3.5 sm:px-8 sm:py-4 w-full sm:w-auto justify-center">
            <span>Explore Asset Services</span>
          </a>
        </div>

        {/* Responsive Mobile-Ready Key Corporate Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto text-left">
          <div className="glass-card p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3">
            <div className="p-2 sm:p-2.5 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] shrink-0">
              <Shield size={18} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <div>
              <p className="text-[10px] sm:text-xs text-gray-400">Governance</p>
              <p className="text-xs sm:text-sm font-bold text-white leading-tight">RERA & DLD Licensed</p>
            </div>
          </div>

          <div className="glass-card p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3">
            <div className="p-2 sm:p-2.5 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] shrink-0">
              <Award size={18} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <div>
              <p className="text-[10px] sm:text-xs text-gray-400">Legacy</p>
              <p className="text-xs sm:text-sm font-bold text-white leading-tight">40 Years Excellence</p>
            </div>
          </div>

          <div className="glass-card p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3">
            <div className="p-2 sm:p-2.5 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] shrink-0">
              <Building2 size={18} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <div>
              <p className="text-[10px] sm:text-xs text-gray-400">Portfolio</p>
              <p className="text-xs sm:text-sm font-bold text-white leading-tight">$2.5B+ Under Mgt</p>
            </div>
          </div>

          <div className="glass-card p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3">
            <div className="p-2 sm:p-2.5 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] shrink-0">
              <TrendingUp size={18} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <div>
              <p className="text-[10px] sm:text-xs text-gray-400">Optimization</p>
              <p className="text-xs sm:text-sm font-bold text-white leading-tight">High Lease Yield</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
