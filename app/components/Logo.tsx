'use client';

import React from 'react';

export const BizzioLogo: React.FC<{ size?: number; showText?: boolean }> = ({ 
  size = 40, 
  showText = true 
}) => {
  return (
    <div className="flex items-center gap-3 select-none">
      <div style={{ width: size, height: size }} className="bg-[#6B2FBF] rounded-xl flex items-center justify-center shadow-lg">
        <span className="text-[#FFB100] font-black text-2xl lowercase">b</span>
      </div>
      {showText && (
        <span className="text-4xl font-black tracking-tighter text-[#FFB100]">bizzio</span>
      )}
    </div>
  );
};
