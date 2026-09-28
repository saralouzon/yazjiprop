import React, { useState } from 'react';
import { Calculator, ArrowRight, DollarSign, Percent, Sparkles, ShieldCheck } from 'lucide-react';

export default function RoiCalculator() {
  const [propertyValue, setPropertyValue] = useState(3500000); // 3.5M AED
  const [currentRent, setCurrentRent] = useState(250000); // 250k AED/year

  // Calculation Logic
  const grossYield = ((currentRent / propertyValue) * 100).toFixed(2);
  // Yazji optimization boosts net yield by ~1.2% through zero vacancy & premium corporate tenants
  const optimizedRent = Math.round(currentRent * 1.15);
  const optimizedYield = ((optimizedRent / propertyValue) * 100).toFixed(2);
  const annualGain = optimizedRent - currentRent;

  return (
    <section id="roi-calculator" className="section-padding bg-[#070F1E] relative border-t border-[#D4AF37]/20">
      <div className="container max-w-5xl">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge-gold mb-4">Interactive Landlord Portal</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 font-heading">
            Landlord <span className="text-gold-gradient">Yield & ROI Estimator</span>
          </h2>
          <p className="text-gray-300 text-sm md:text-base">
            Discover how Yazji Real Estate's optimized asset management enhances your net rental returns and eliminates vacancy costs across Dubai properties.
          </p>
        </div>

        {/* Calculator Interface */}
        <div className="glass-card p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Controls Sliders */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Property Value Slider */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-semibold text-gray-200">Estimated Property Asset Value</label>
                <span className="text-lg font-bold text-[#D4AF37] font-heading">
                  AED {propertyValue.toLocaleString()}
                </span>
              </div>
              <input 
                type="range" 
                min="1000000" 
                max="25000000" 
                step="250000" 
                value={propertyValue} 
                onChange={(e) => setPropertyValue(Number(e.target.value))}
                className="w-full accent-[#D4AF37] bg-gray-700 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>AED 1M</span>
                <span>AED 12.5M</span>
                <span>AED 25M+</span>
              </div>
            </div>

            {/* Current Rent Slider */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-semibold text-gray-200">Current Expected Annual Rental Income</label>
                <span className="text-lg font-bold text-[#D4AF37] font-heading">
                  AED {currentRent.toLocaleString()}
                </span>
              </div>
              <input 
                type="range" 
                min="80000" 
                max="1500000" 
                step="10000" 
                value={currentRent} 
                onChange={(e) => setCurrentRent(Number(e.target.value))}
                className="w-full accent-[#D4AF37] bg-gray-700 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>AED 80K</span>
                <span>AED 750K</span>
                <span>AED 1.5M+</span>
              </div>
            </div>

            {/* Current vs Yazji Comparative Badges */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div className="p-4 rounded-lg bg-[#121212] border border-gray-800">
                <p className="text-xs text-gray-400">Self-Managed Gross Yield</p>
                <p className="text-xl font-bold text-gray-200">{grossYield}% / yr</p>
              </div>

              <div className="p-4 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/40">
                <p className="text-xs text-[#D4AF37] font-semibold">Yazji Optimized Yield</p>
                <p className="text-xl font-bold text-[#D4AF37]">{optimizedYield}% / yr</p>
              </div>
            </div>

          </div>

          {/* Results Display */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#121212] to-[#0A192F] p-6 md:p-8 rounded-xl border border-[#D4AF37]/40 text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-bold">
              <Sparkles size={14} />
              <span>Projected Landlord Value Add</span>
            </div>

            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Optimized Annual Rental Revenue</p>
              <p className="text-3xl md:text-4xl font-extrabold text-gold-gradient font-heading">
                AED {optimizedRent.toLocaleString()}
              </p>
            </div>

            <div className="p-3 bg-[#070F1E] rounded-lg border border-[#D4AF37]/20">
              <p className="text-xs text-gray-400">Additional Net Revenue / Year</p>
              <p className="text-lg font-bold text-emerald-400">+ AED {annualGain.toLocaleString()}</p>
            </div>

            <ul className="text-left text-xs text-gray-300 space-y-2 pt-2 border-t border-white/10">
              <li className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-[#D4AF37]" />
                Zero tenant default insurance protection
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-[#D4AF37]" />
                Corporate tenant placement at premium rates
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-[#D4AF37]" />
                Automated 24/7 maintenance cost controls
              </li>
            </ul>

            <a href="#list-property" className="btn-gold w-full justify-center text-xs">
              <span>Secure This Yield For Your Asset</span>
              <ArrowRight size={14} />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
