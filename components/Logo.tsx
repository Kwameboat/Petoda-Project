import React from 'react';

interface LogoProps {
  className?: string;
  isLight?: boolean; // isLight means the background is light, so text should be dark
}

const Logo: React.FC<LogoProps> = ({ className = "h-12 w-auto", isLight = false }) => {
  // Brand Colors
  const gold = '#d97706';
  const text = isLight ? '#0f172a' : '#ffffff';

  return (
    <svg 
      viewBox="0 0 200 56" 
      className={className} 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Petoda Enterprise Logo"
    >
      {/* Icon Group */}
      <g>
        {/* Background Shape for P - Gold Rounded Square */}
        <rect x="2" y="8" width="40" height="40" rx="10" fill={gold} />
        
        {/* The Letter P */}
        <path 
          d="M17 18h8c5 0 8 2.5 8 7s-3 7-8 7h-4v7" 
          stroke="white" 
          strokeWidth="4" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
        <path d="M17 18v21" stroke="white" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Text Group */}
      <text 
        x="54" 
        y="36" 
        fill={text} 
        fontFamily="serif" 
        fontWeight="800" 
        fontSize="28"
        letterSpacing="0.5"
      >
        PETODA
      </text>
      
      {/* Subtitle */}
      <text 
        x="56" 
        y="49" 
        fill={text} 
        fontFamily="sans-serif" 
        fontWeight="600" 
        fontSize="9" 
        letterSpacing="3"
        opacity="0.85"
      >
        ENTERPRISE
      </text>
    </svg>
  );
};

export default Logo;