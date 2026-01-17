'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { PITCH_DATA } from '../../content';

export const WelcomeSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#6B2FBF] overflow-hidden">
      {/* Main Content Area */}
      <div className="flex-1 flex items-center pb-16">
        {/* Left Side - Logo + Tagline */}
        <div className="w-[40%] h-full flex flex-col items-start justify-center z-10 pl-20 pr-8">
          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={isActive ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-[8vw] font-black text-white leading-none drop-shadow-2xl tracking-tighter mb-6"
          >
            bizzio
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isActive ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl text-white/90 font-bold leading-relaxed max-w-md"
          >
            {PITCH_DATA.tagline}
          </motion.p>
        </div>

        {/* Right Side - Hero Image */}
        <div className="w-[60%] h-full flex items-center justify-center p-10 pr-16 z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isActive ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-full h-[80%] rounded-[32px] overflow-hidden shadow-2xl border-4 border-white/20"
          >
            <img 
              src="/hero-image.png" 
              className="w-full h-full object-cover" 
              alt="Bizzio App"
              onError={(e) => { 
                (e.target as HTMLImageElement).style.display = 'none';
                (e.target as HTMLImageElement).parentElement!.classList.add('bg-gradient-to-br', 'from-purple-600', 'to-purple-900');
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#6B2FBF]/30 via-transparent to-transparent" />
          </motion.div>
        </div>
      </div>

      {/* Bottom Center - Orange Subheadline (FIXED - more visible) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={isActive ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="absolute bottom-8 left-0 right-0 flex justify-center z-20"
      >
        <p className="text-xl text-[#FFB100] font-bold text-center bg-[#6B2FBF]/80 backdrop-blur-sm px-8 py-3 rounded-full">
          {PITCH_DATA.subheadline}
        </p>
      </motion.div>
    </div>
  );
};
