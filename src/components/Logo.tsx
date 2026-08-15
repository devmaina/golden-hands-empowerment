import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  theme?: 'dark' | 'light';
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', showTagline = true, theme = 'light' }) => {
  const iconSizeClass = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-9 h-9 sm:w-10 sm:h-10 text-sm sm:text-base',
    lg: 'w-12 h-12 text-xl'
  }[size];

  const textSizeClass = {
    sm: 'text-xs sm:text-sm',
    md: 'text-sm sm:text-base font-extrabold tracking-tight',
    lg: 'text-xl sm:text-2xl font-extrabold tracking-tight'
  }[size];

  const subtextSizeClass = {
    sm: 'text-[8px]',
    md: 'text-[9px] sm:text-[10px]',
    lg: 'text-xs'
  }[size];

  return (
    <div className="flex items-center space-x-2.5 sm:space-x-3 select-none group">
      {/* Refined Gold Monogram Crest */}
      <div className={`${iconSizeClass} bg-[#0A0A0A] border border-[#C5A059]/50 rounded-xl flex items-center justify-center font-black text-[#C5A059] flex-shrink-0 shadow-sm transition-all duration-300 group-hover:border-[#C5A059]`}>
        GH
      </div>

      {/* Brand Text */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`${textSizeClass} font-black tracking-tight text-black`}>
            GOLDEN HANDS <span className="text-[#C5A059] font-bold">EMPOWERMENT</span>
          </span>
          <span className="hidden sm:inline-block px-2 py-0.5 text-[8px] font-black uppercase tracking-wider rounded bg-black text-[#C5A059]">
            LTD
          </span>
        </div>
        
        {showTagline && (
          <div className="flex items-center gap-1.5 mt-1">
            <p className={`uppercase tracking-[0.18em] font-black ${subtextSizeClass} text-gray-400`}>
              Honest & Reliable Recruitment
            </p>
            <span className="inline-block w-1 h-1 rounded-full bg-[#C5A059]" />
            <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest text-[#C5A059]">
              KAPEA Licensed
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

