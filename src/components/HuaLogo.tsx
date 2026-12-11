import React from 'react';

interface HuaLogoMarkProps {
  className?: string;
}

export const HuaLogoMark: React.FC<HuaLogoMarkProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M15.4 16C11.8 13.6 9.5 9.2 10.6 4.4C13.7 6.8 15.2 11.2 15.4 16Z"
      fill="#D11D6D"
    />
    <path
      d="M16.6 16C20.2 13.6 22.5 9.2 21.4 4.4C18.3 6.8 16.8 11.2 16.6 16Z"
      fill="#D11D6D"
    />
    <path
      d="M15.4 16C11.8 18.4 9.5 22.8 10.6 27.6C13.7 25.2 15.2 20.8 15.4 16Z"
      fill="#D11D6D"
    />
    <path
      d="M16.6 16C20.2 18.4 22.5 22.8 21.4 27.6C18.3 25.2 16.8 20.8 16.6 16Z"
      fill="#D11D6D"
    />
  </svg>
);
