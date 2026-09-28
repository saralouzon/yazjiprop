import React from 'react';
import { useApp } from '../context/AppContext';

export default function BrandLogo({ size = 'medium', className = '' }) {
  const { theme } = useApp();

  const heights = {
    small: 'h-8',
    medium: 'h-10 sm:h-12',
    large: 'h-16 sm:h-20'
  };

  const textColor = theme === 'dark' ? '#FFFFFF' : '#0A192F';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg 
        className={`${heights[size]} w-auto transition-transform duration-300 hover:scale-105`} 
        viewBox="0 0 380 180" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Yazji Real Estate Logo"
      >
        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3E5AB" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9A7B38" />
          </linearGradient>
          
          <filter id="goldGlow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#D4AF37" floodOpacity="0.3" />
          </filter>
        </defs>

        {/* Top Monogram "Y A" */}
        <g transform="translate(140, 5)">
          <path 
            d="M 10 5 L 32 42 L 32 75 L 44 75 L 44 42 L 66 5 L 50 5 L 38 28 L 26 5 Z" 
            fill={textColor} 
          />
          <path 
            d="M 52 75 L 64 75 L 82 22 L 72 5 L 52 60 M 74 15 L 94 75 L 106 75 L 78 5 Z" 
            fill={textColor} 
          />
          <path 
            d="M 2 54 C 30 30, 75 20, 115 45 C 85 30, 40 38, 18 56 Z" 
            fill="url(#goldGrad)" 
            filter="url(#goldGlow)"
          />
        </g>

        {/* Main Brand Text "Y A Z J I" */}
        <text 
          x="190" 
          y="128" 
          fontFamily="'Playfair Display', 'Cinzel', 'Cairo', serif" 
          fontSize="46" 
          fontWeight="800" 
          fill={textColor} 
          letterSpacing="12" 
          textAnchor="middle"
        >
          YAZJI
        </text>

        {/* Bottom Section */}
        <line x1="30" y1="156" x2="115" y2="156" stroke="url(#goldGrad)" strokeWidth="2" strokeLinecap="round" />
        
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

        <line x1="265" y1="156" x2="350" y2="156" stroke="url(#goldGrad)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
