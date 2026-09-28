import React from 'react';
import { UserCheck, FileCheck2, Wrench, Wallet, TrendingUp, Shield, Check } from 'lucide-react';

export default function AssetManagement() {
  const services = [
    {
      icon: <UserCheck className="w-8 h-8 text-[#D4AF37]" />,
      title: "Rigorous Tenant Filtering & Vetting",
      description: "Comprehensive background screening, credit checks, employment verification, and behavioral analysis to guarantee premium, reliable occupants for your asset."
    },
    {
      icon: <FileCheck2 className="w-8 h-8 text-[#D4AF37]" />,
      title: "Official Ejari & Legal Compliance",
      description: "Instant Dubai Land Department (DLD) documentation, Ejari contract drafting, renewal registration, and full legal dispute protection."
    },
    {
      icon: <Wrench className="w-8 h-8 text-[#D4AF37]" />,
      title: "24/7 Facility Care & Maintenance",
      description: "Dedicated rapid-response maintenance engineering teams for MEP, HVAC, emergency repairs, and scheduled preventive property inspections."
    },
    {
      icon: <Wallet className="w-8 h-8 text-[#D4AF37]" />,
      title: "Guaranteed Rent Collection & Payouts",
      description: "Automated direct bank rental transfers, cheque clearance monitoring, real-time landlord digital statements, and zero-default protection protocols."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-[#D4AF37]" />,
      title: "High-ROI Yield Optimization",
      description: "Dynamic pricing algorithms tuning between long-term leases and premium corporate short-term rentals to maximize gross capital yield."
    },
    {
      icon: <Shield className="w-8 h-8 text-[#D4AF37]" />,
      title: "Hands-Free Landlord Representation",
      description: "Complete power of attorney handling, building management liaison, move-in/move-out handovers, and comprehensive security deposit escrow management."
    }
  ];

  return (
    <section id="management" className="section-padding bg-[#0A192F] relative">
      <div className="container">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge-gold mb-4">Dedicated Landlord Hub</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6 font-heading">
            End-to-End <span className="text-gold-gradient">Property & Asset Management</span>
          </h2>
          <p className="text-gray-300 text-base md:text-lg leading-relaxed">
            Eliminate the stress of landlord oversight. We safeguard your real estate holdings in Dubai while driving maximum occupancy and capital appreciation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((srv, idx) => (
            <div key={idx} className="glass-card p-8 group hover:border-[#D4AF37] transition-all">
              <div className="p-4 rounded-xl bg-[#070F1E] border border-[#D4AF37]/30 w-fit mb-6 group-hover:scale-110 transition-transform">
                {srv.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-heading group-hover:text-[#D4AF37] transition-colors">
                {srv.title}
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                {srv.description}
              </p>
            </div>
          ))}
        </div>

        {/* Landlord Guarantee Banner */}
        <div className="glass-card p-8 md:p-10 border-l-4 border-l-[#D4AF37] bg-gradient-to-r from-[#121212] via-[#0A192F] to-[#070F1E]">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3">
              <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">The Yazji Landlord Promise</span>
              <h3 className="text-2xl font-bold text-white font-heading">
                100% On-Time Rent Transfer Guarantee & Zero Legal Friction
              </h3>
              <p className="text-sm text-gray-300 max-w-2xl">
                We handle every single detail—from initial tenant vetting to final move-out inspections. You sit back and receive consistent net income.
              </p>
            </div>

            <a href="#list-property" className="btn-gold shrink-0 text-sm">
              <span>List Your Property Today</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
