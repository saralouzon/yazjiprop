import React, { useState, useEffect, useRef } from 'react';
import { History, ShieldAlert, Award, Globe2, Building, CheckCircle2 } from 'lucide-react';
import yazjiCrest from '../assets/yazji_crest.png';

export default function Legacy() {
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
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="legacy" ref={sectionRef} className="section-padding bg-[#070F1E] relative overflow-hidden border-t border-b border-[#D4AF37]/20">
      
      {/* Background Subtle Pattern */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>

      <div className="container relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge-gold mb-4">40-Year Investment History</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6 font-heading">
            Our Legacy of Trust & <span className="text-gold-gradient">Asset Stewardship</span>
          </h2>
          <p className="text-gray-300 text-base md:text-lg leading-relaxed">
            Founded in 1985, Yazji Real Estate has evolved over four decades into one of Dubai’s most revered private real estate and asset management hubs.
          </p>
        </div>

        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20">
          
          {/* Left Visual Crest Emblem */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative p-3 rounded-2xl border border-[#D4AF37]/40 bg-[#0A192F]/80 shadow-2xl backdrop-blur-md max-w-md w-full text-center group">
              <img 
                src={yazjiCrest} 
                alt="Yazji Real Estate Heritage Crest" 
                className="w-full h-auto rounded-xl object-contain shadow-lg transition-transform duration-500 group-hover:scale-102"
              />
              <div className="mt-4 p-4 bg-[#121212] rounded-xl border border-[#D4AF37]/20">
                <p className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">Corporate Identity & Asset House</p>
                <p className="text-sm text-gray-300 italic mt-1 font-serif">"Safeguarding capital, optimizing yields, since 1985."</p>
              </div>
            </div>
          </div>

          {/* Right Narrative Timeline */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-6 text-gray-300">
              
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] shrink-0 mt-1">
                  <History size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-heading mb-2">1985 — The Foundation</h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Yazji Real Estate commenced operations as a dedicated property investment and advisory firm, building long-standing relationships with prominent GCC family offices and asset owners.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] shrink-0 mt-1">
                  <Globe2 size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-heading mb-2">Strategic Dubai Luxury Expansion</h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Recognizing Dubai's emergence as a global financial epicenter, Yazji established its flagship corporate headquarters to deliver boutique asset management services for high-net-worth landlords and institutional portfolios.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] shrink-0 mt-1">
                  <Building size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-heading mb-2">Modern PropTech & Governance</h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Today, Yazji integrates automated Ejari legal registration, 24/7 preventive facility tracking, and dynamic rental yield modeling to ensure maximum landlord profitability and zero vacancy friction.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Animated Statistics Counter Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          
          <div className="glass-card p-6 text-center border-b-4 border-b-[#D4AF37]">
            <p className="text-4xl md:text-5xl font-black text-gold-gradient font-heading mb-2">
              {counters.years}+
            </p>
            <p className="text-sm font-semibold text-white uppercase tracking-wider">Years of Trust</p>
            <p className="text-xs text-gray-400 mt-1">Established 1985</p>
          </div>

          <div className="glass-card p-6 text-center border-b-4 border-b-[#D4AF37]">
            <p className="text-4xl md:text-5xl font-black text-gold-gradient font-heading mb-2">
              ${counters.aum}B+
            </p>
            <p className="text-sm font-semibold text-white uppercase tracking-wider">Assets Under Mgt</p>
            <p className="text-xs text-gray-400 mt-1">Dubai Luxury Portfolios</p>
          </div>

          <div className="glass-card p-6 text-center border-b-4 border-b-[#D4AF37]">
            <p className="text-4xl md:text-5xl font-black text-gold-gradient font-heading mb-2">
              {counters.retention}%
            </p>
            <p className="text-sm font-semibold text-white uppercase tracking-wider">Retention Rate</p>
            <p className="text-xs text-gray-400 mt-1">Landlords & High Net Worth Clients</p>
          </div>

          <div className="glass-card p-6 text-center border-b-4 border-b-[#D4AF37]">
            <p className="text-4xl md:text-5xl font-black text-gold-gradient font-heading mb-2">
              {counters.leases.toLocaleString()}+
            </p>
            <p className="text-sm font-semibold text-white uppercase tracking-wider">Ejari & Lease Contracts</p>
            <p className="text-xs text-gray-400 mt-1">Executed Seamlessly</p>
          </div>

        </div>

      </div>
    </section>
  );
}
