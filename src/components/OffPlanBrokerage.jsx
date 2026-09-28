import React from 'react';
import { Award, CheckCircle2, Shield, Sparkles, Building2, KeyRound } from 'lucide-react';

export default function OffPlanBrokerage() {
  const developers = [
    { name: "EMAAR Properties", highlight: "Downtown & Dubai Creek Allocation" },
    { name: "DAMAC Properties", highlight: "Luxury Waterfront & Golf Estates" },
    { name: "NAKHEEL", highlight: "Palm Jumeirah & Islands Private Desk" },
    { name: "MERAAS / Dubai Holding", highlight: "City Walk & Bluewaters Residences" },
    { name: "SELECT GROUP", highlight: "Marina Masterpiece Developments" },
    { name: "SOBHA REALTY", highlight: "Sobha Hartland Sanctuary Units" }
  ];

  return (
    <section id="offplan" className="section-padding bg-[#0A192F] relative overflow-hidden">
      
      {/* Decorative ambient background */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge-gold mb-4">VIP Brokerage & Developer Alliances</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6 font-heading">
            Exclusive <span className="text-gold-gradient">Off-Plan Allocations</span>
          </h2>
          <p className="text-gray-300 text-base md:text-lg leading-relaxed">
            Leveraging our 40-year standing in the UAE market, Yazji Real Estate provides investors and landlords direct access to high-demand flagship launches prior to public release.
          </p>
        </div>

        {/* Developer Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {developers.map((dev, idx) => (
            <div key={idx} className="glass-card p-6 border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all group">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">Licensed Allocation Partner</span>
                <Sparkles size={16} className="text-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-2xl font-black text-white font-heading mb-2 group-hover:text-gold-gradient transition-colors">
                {dev.name}
              </h3>
              <p className="text-xs text-gray-400 font-medium">
                {dev.highlight}
              </p>
            </div>
          ))}
        </div>

        {/* Advisory Services Card */}
        <div className="glass-card p-8 md:p-12 bg-gradient-to-r from-[#121212] via-[#070F1E] to-[#0A192F] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-4">
            <span className="badge-gold">Private Wealth & Off-Plan Advisory</span>
            <h3 className="text-2xl md:text-3xl font-bold text-white font-heading">
              Secure Direct Developer Pricing & Priority Unit Selection
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Our brokerage desk represents buyers and asset consolidators at zero buyer commission. Gain first-tier access to pre-launch inventories with optimal payment plans and capital growth trajectories.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-200">
                <CheckCircle2 size={16} className="text-[#D4AF37]" />
                Zero Buyer Commission
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-200">
                <CheckCircle2 size={16} className="text-[#D4AF37]" />
                Direct Escrow Account Contracting
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-200">
                <CheckCircle2 size={16} className="text-[#D4AF37]" />
                Golden Visa Eligibility Assistance
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-200">
                <CheckCircle2 size={16} className="text-[#D4AF37]" />
                Handover Leasing Integration
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 text-center lg:text-right">
            <a href="#contact" className="btn-gold text-sm px-6 py-4 w-full sm:w-auto inline-flex justify-center">
              Request Off-Plan Access
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
