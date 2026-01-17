'use client';

import React from 'react';
import { SlideProps } from '../../types';
import { PITCH_DATA } from '../../content';
import { Mic, Zap, CheckCircle, Play } from 'lucide-react';

export const DemoSlide: React.FC<SlideProps> = ({ isActive }) => {
  const icons = [<Mic key="mic" className="text-white w-7 h-7" />, <Zap key="zap" className="text-white w-7 h-7" />, <CheckCircle key="check" className="text-white w-7 h-7" />];
  
  return (
    <div className="flex flex-col h-full">
      <h2 className="text-5xl font-black mb-8 text-gray-900 text-center tracking-tighter">{PITCH_DATA.demo.headline}</h2>
      <div className="grid grid-cols-12 gap-12 flex-1 items-center px-6">
        
        {/* Phone Mockup - Google Pixel 7 style (9:20 aspect ratio) */}
        <div className="col-span-5 flex justify-center items-center">
          <div className="relative flex flex-col items-center">
            {/* Phone Frame - Pixel 7 dimensions: 9:20 aspect ratio */}
            <div 
              className="relative bg-gray-900 rounded-[36px] p-[6px] shadow-2xl"
              style={{ width: '240px' }}
            >
              {/* Inner bezel */}
              <div className="relative bg-black rounded-[30px] overflow-hidden">
                {/* Screen area - Pixel 7 aspect ratio 9:20 */}
                <div 
                  className="relative bg-black"
                  style={{ 
                    width: '228px', 
                    height: '507px', /* 228 * 20/9 = 506.67 */
                  }}
                >
                  {/* Camera punch hole - Pixel style centered */}
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-3 h-3 bg-gray-800 rounded-full z-20 ring-1 ring-gray-700" />
                  
                  {/* YouTube Video - Full screen, no cropping */}
                  <iframe 
                    src={`${PITCH_DATA.demo.videoUrl}?autoplay=1&mute=1&loop=1&playlist=Tlq_uqGGwgA&controls=0&modestbranding=1`} 
                    className="absolute inset-0 w-full h-full"
                    style={{ border: 'none' }}
                    allow="autoplay; encrypted-media" 
                    title="Bizzio Demo"
                    allowFullScreen
                  />
                </div>
              </div>
              
              {/* Side buttons - Pixel style */}
              <div className="absolute right-[-2px] top-24 w-[3px] h-10 bg-gray-700 rounded-l-sm" /> {/* Power */}
              <div className="absolute left-[-2px] top-20 w-[3px] h-6 bg-gray-700 rounded-r-sm" /> {/* Volume up */}
              <div className="absolute left-[-2px] top-28 w-[3px] h-6 bg-gray-700 rounded-r-sm" /> {/* Volume down */}
            </div>
            
            {/* Subtle glow */}
            <div className="absolute -inset-4 bg-gradient-to-br from-[#6B2FBF]/20 to-[#FFB100]/20 rounded-[50px] -z-10 blur-2xl" />
          </div>
        </div>

        {/* Steps */}
        <div className="col-span-7 space-y-8">
          {PITCH_DATA.demo.steps.map((step, i) => (
            <div key={i} className="flex items-start gap-6">
              <div className="w-14 h-14 rounded-[20px] bg-[#6B2FBF] flex items-center justify-center shadow-lg shrink-0">{icons[i]}</div>
              <div>
                <h3 className="text-2xl font-black text-gray-900 tracking-tight">{step.title}</h3>
                <p className="text-lg text-gray-400 font-medium">{step.sub}</p>
              </div>
            </div>
          ))}
          <div className="pt-8 border-t flex items-center gap-5">
            <div className="bg-[#FFB100] p-3 rounded-xl"><Play className="text-white fill-white w-7 h-7" /></div>
            <div className="text-[#6B2FBF] font-black text-3xl tracking-tighter">{PITCH_DATA.demo.footer}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
