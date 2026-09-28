import React from 'react';

export default function BrandLogo({ size = 'medium', className = '' }) {
  // Height sizing
  const heights = {
    small: 'h-8',
    medium: 'h-10 sm:h-12',
    large: 'h-16 sm:h-20'
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Seamless Vector Logo matching User's Official Design */}
      <svg 
        className={`${heights[size]} w-auto text-white transition-transform duration-300 hover:scale-105`} 
        viewBox="0 0 380 180" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Yazji Real Estate Logo"
      >
        <defs>
          {/* Gold Gradient */}
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3E5AB" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9A7B38" />
          </linearGradient>
          
          {/* Subtle Glow */}
          <filter id="goldGlow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#D4AF37" floodOpacity="0.3" />
          </filter>
        </defs>

        {/* Top Monogram "Y A" */}
        <g transform="translate(140, 5)">
          {/* "Y" Stem and Arms */}
          <path 
            d="M 10 5 L 32 42 L 32 75 L 44 75 L 44 42 L 66 5 L 50 5 L 38 28 L 26 5 Z" 
            fill="#FFFFFF" 
          />
          {/* "A" Legs and Apex */}
          <path 
            d="M 52 75 L 64 75 L 82 22 L 72 5 L 52 60 M 74 15 L 94 75 L 106 75 L 78 5 Z" 
            fill="#FFFFFF" 
          />
          
          {/* Gold Swoosh Arc crossing through Y and A */}
          <path 
            d="M 2 54 C 30 30, 75 20, 115 45 C 85 30, 40 38, 18 56 Z" 
            fill="url(#goldGrad)" 
            filter="url(#goldGlow)"
          />
        </g>

        {/* Main Brand Text "Y A Z J I" in Luxury Serif */}
        <text 
          x="190" 
          y="128" 
          fontFamily="'Playfair Display', 'Cinzel', Georgia, serif" 
          fontSize="46" 
          fontWeight="800" 
          fill="#FFFFFF" 
          letterSpacing="12" 
          textAnchor="middle"
        >
          YAZJI
        </text>

        {/* Bottom Section: Gold Line - REAL ESTATE - Gold Line */}
        {/* Left Rule */}
        <line x1="30" y1="156" x2="115" y2="156" stroke="url(#goldGrad)" strokeWidth="2" strokeLinecap="round" />
        
        {/* Subtitle */}
        <text 
          x="190" 
          y="160" 
          fontFamily="'Plus Jakarta Sans', sans-serif" 
          fontSize="14" 
          fontWeight="700" 
          fill="url(#goldGrad)" 
          letterSpacing="7" 
          textAnchor="middle"
        >
          REAL ESTATE
        </text>

        {/* Right Rule */}
        <line x1="265" y1="156" x2="350" y2="156" stroke="url(#goldGrad)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
