
import React from 'react';
import { Loader2 } from 'lucide-react';

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost' | 'icon', isLoading?: boolean, active?: boolean }> = ({ 
  children, 
  className = "", 
  variant = 'primary', 
  isLoading = false,
  disabled,
  active = false,
  ...props 
}) => {
  const baseStyles = "px-4 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 shadow-sm";
  
  // Dark Sage Garden Theme Palette
  const variants = {
    primary: "bg-[#608055] hover:bg-[#4a6741] text-[#e2e8db] shadow-[#608055]/20", // Sage Green
    secondary: "bg-[#222622] hover:bg-[#2c332c] text-[#e2e8db] border border-[#3a453a]", // Dark Charcoal
    ghost: "bg-transparent hover:bg-[#2c332c] text-[#8da38a] hover:text-[#e2e8db]", // Muted Text
    icon: `p-2 aspect-square ${active ? 'bg-[#608055] text-white shadow-inner' : 'bg-[#222622] text-[#8da38a] hover:bg-[#2c332c] border border-[#3a453a]'}`
  };

  return (
    <button 
      className={`${variant === 'icon' ? '' : baseStyles} ${variants[variant]} ${className}`} 
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
};

export const Slider: React.FC<{ value: number; min: number; max: number; onChange: (val: number) => void; label?: string }> = ({ value, min, max, onChange, label }) => (
  <div className="flex flex-col gap-1 w-full">
    {label && <span className="text-[10px] uppercase tracking-wider font-bold text-[#8da38a]">{label}</span>}
    <input
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full h-2 bg-[#222622] rounded-lg appearance-none cursor-pointer accent-[#608055] border border-[#3a453a]"
    />
  </div>
);

export const Card: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className = "" }) => (
  <div className={`bg-[#1a1d1a]/90 backdrop-blur-md border border-[#3a453a] rounded-2xl p-4 shadow-md ${className}`}>
    {children}
  </div>
);

export const TabButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`flex-1 flex flex-col items-center gap-1 p-3 rounded-xl transition-colors ${
      active 
        ? 'bg-[#608055] text-[#e2e8db] shadow-md shadow-black/20' // Solid active state
        : 'text-[#8da38a] hover:bg-[#2c332c] hover:text-[#e2e8db]' // Muted inactive state
    }`}
  >
    {icon}
    <span className="text-xs font-medium">{label}</span>
  </button>
);

export const BeardStyleIcon: React.FC<{ type: string, className?: string }> = ({ type, className = "w-8 h-8" }) => {
  const styles: Record<string, React.ReactNode> = {
    'full': (
      <svg viewBox="0 0 100 100" fill="currentColor" className={className}>
        <path d="M30,40 Q50,25 70,40 Q75,55 70,80 Q50,95 30,80 Q25,55 30,40 Z M35,55 Q50,60 65,55 L65,50 Q50,55 35,50 Z" />
      </svg>
    ),
    'stubble': (
      <svg viewBox="0 0 100 100" fill="currentColor" className={className}>
        <path d="M30,40 Q50,30 70,40 L70,80 Q50,90 30,80 Z" opacity="0.5" />
        <circle cx="35" cy="50" r="2"/> <circle cx="45" cy="55" r="2"/>
        <circle cx="55" cy="52" r="2"/> <circle cx="65" cy="58" r="2"/>
        <circle cx="40" cy="65" r="2"/> <circle cx="50" cy="70" r="2"/>
        <circle cx="60" cy="68" r="2"/> <circle cx="45" cy="75" r="2"/>
      </svg>
    ),
    'goatee': (
      <svg viewBox="0 0 100 100" fill="currentColor" className={className}>
        <path d="M40,65 Q50,65 60,65 L60,80 Q50,90 40,80 Z" />
        <path d="M40,60 Q50,65 60,60 L60,65 Q50,70 40,65 Z" />
      </svg>
    ),
    'moustache': (
      <svg viewBox="0 0 100 100" fill="currentColor" className={className}>
        <path d="M30,55 Q50,45 70,55 Q80,60 70,65 Q50,55 30,65 Q20,60 30,55 Z" />
      </svg>
    ),
    'handlebar': (
      <svg viewBox="0 0 100 100" fill="currentColor" className={className}>
        <path d="M25,50 Q30,60 35,55 Q50,45 65,55 Q70,60 75,50 Q70,40 65,50 Q50,45 35,50 Q30,40 25,50 Z" />
      </svg>
    ),
    'chops': (
      <svg viewBox="0 0 100 100" fill="currentColor" className={className}>
        <path d="M20,40 L30,40 L30,70 L20,60 Z M80,40 L70,40 L70,70 L80,60 Z" />
      </svg>
    ),
    'anchor': (
      <svg viewBox="0 0 100 100" fill="currentColor" className={className}>
        <path d="M35,55 Q50,50 65,55 L65,60 Q50,55 35,60 Z" />
        <path d="M45,70 L55,70 L50,85 Z" />
        <path d="M35,75 L40,75 L35,80 Z M65,75 L60,75 L65,80 Z" />
      </svg>
    ),
    'circle': (
      <svg viewBox="0 0 100 100" fill="currentColor" className={className}>
        <path d="M40,55 Q50,50 60,55 L60,80 Q50,90 40,80 Z M45,60 Q50,60 55,60 L55,75 Q50,80 45,75 Z" fillRule="evenodd"/>
      </svg>
    ),
    'horseshoe': (
      <svg viewBox="0 0 100 100" fill="currentColor" className={className}>
        <path d="M30,55 Q50,45 70,55 L70,80 L60,80 L60,60 Q50,55 40,60 L40,80 L30,80 Z" />
      </svg>
    ),
    'garibaldi': (
      <svg viewBox="0 0 100 100" fill="currentColor" className={className}>
         <path d="M30,40 Q50,30 70,40 Q80,60 75,85 Q50,100 25,85 Q20,60 30,40 Z M35,55 Q50,60 65,55 L65,50 Q50,55 35,50 Z" />
      </svg>
    ),
    'curtain': (
      <svg viewBox="0 0 100 100" fill="currentColor" className={className}>
        <path d="M25,40 L35,40 L35,75 Q50,85 65,75 L65,40 L75,40 L75,80 Q50,100 25,80 Z" />
      </svg>
    ),
    'patch': (
      <svg viewBox="0 0 100 100" fill="currentColor" className={className}>
        <path d="M45,70 L55,70 L52,78 L48,78 Z" />
      </svg>
    ),
    'clean': (
      <svg viewBox="0 0 100 100" fill="currentColor" className={className}>
         <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5" />
         <line x1="30" y1="30" x2="70" y2="70" stroke="currentColor" strokeWidth="2" />
         <line x1="70" y1="30" x2="30" y2="70" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  };

  return (
    <div className={`opacity-90 ${className}`}>
      {styles[type] || styles['full']}
    </div>
  );
};
