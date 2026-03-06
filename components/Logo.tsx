import React from 'react';

export const IronCladIcon: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 256 256" className={className} role="img" aria-label="IronClad Icon">
    <rect x="18" y="18" width="220" height="220" rx="32" fill="#000000" stroke="#FFFFFF" strokeWidth="12"/>
    <rect x="56" y="56" width="144" height="144" rx="22" fill="#FFB300"/>
    <rect x="120" y="82" width="18" height="92" rx="8" fill="#000000"/>
    <rect x="94" y="82" width="68" height="18" rx="9" fill="#000000"/>
    <rect x="94" y="156" width="68" height="18" rx="9" fill="#000000"/>
    <circle cx="129" cy="128" r="12" fill="#FFB300"/>
    <rect x="124.5" y="140" width="9" height="16" rx="4.5" fill="#FFB300"/>
  </svg>
);

export const IronCladBadge: React.FC<{ className?: string }> = ({ className = "w-auto h-12" }) => (
  <svg viewBox="0 0 560 160" className={className} role="img" aria-label="IRONCLAD Minneapolis MN logo">
    <rect x="6" y="6" width="548" height="148" rx="18" fill="#000000" stroke="#FFFFFF" strokeWidth="6"/>
    <rect x="26" y="26" width="108" height="108" rx="14" fill="#FFB300"/>
    <rect x="72" y="42" width="16" height="76" rx="6" fill="#000000"/>
    <rect x="58" y="42" width="44" height="14" rx="7" fill="#000000"/>
    <rect x="58" y="104" width="44" height="14" rx="7" fill="#000000"/>
    <circle cx="80" cy="80" r="8.5" fill="#FFB300"/>
    <rect x="76.5" y="87.5" width="7" height="11" rx="3.5" fill="#FFB300"/>
    <text x="152" y="74" fill="#FFFFFF" fontFamily="Montserrat, sans-serif" fontSize="54" fontWeight="900" letterSpacing="1.5">IRONCLAD</text>
    <text x="154" y="116" fill="#FFB300" fontFamily="Montserrat, sans-serif" fontSize="22" fontWeight="800" letterSpacing="4.5">MINNEAPOLIS MN</text>
  </svg>
);

export const IronCladWordmark: React.FC<{ className?: string }> = ({ className = "w-auto h-16" }) => (
  <svg viewBox="0 0 720 140" className={className} role="img" aria-label="IRONCLAD Wordmark">
    <text x="0" y="86" fill="#FFFFFF" fontFamily="Montserrat, sans-serif" fontSize="84" fontWeight="900" letterSpacing="2">IRONCLAD</text>
  </svg>
);