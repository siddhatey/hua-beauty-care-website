import React from 'react';

interface HuaLogoProps {
  className?: string;
}

export const HuaLogo: React.FC<HuaLogoProps> = ({ className = 'h-10 w-auto' }) => (
  <img
    src="/assets/aistudio/hua-pink_0869e85c.png"
    alt="Hua Beauty Care"
    referrerPolicy="no-referrer"
    className={`object-contain mix-blend-multiply select-none ${className}`}
  />
);
