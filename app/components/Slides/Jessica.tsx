'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { PITCH_DATA } from '../../content';

export const JessicaSlide: React.FC<SlideProps> = ({ isActive }) => {
  const data = PITCH_DATA.jessica;
  const [revealStep, setRevealStep] = useState(0);
  const maxSteps = 3;

  // Reset reveal step when slide becomes inactive
  useEffect(() => {
    if (!isActive) {
      setRevealStep(0);
    }
  }, [isActive]);

  // Handle click or spacebar to reveal next stat
  const handleReveal = useCallback(() => {
    if (revealStep < maxSteps) {
      setRevealStep(prev => prev + 1);
    }
  }, [revealStep]);

  // Listen for clicks and Enter key (spacebar is used for slide navigation)
  useEffect(() => {
    if (!isActive) return;

    const handleClick = (e: MouseEvent) => {
      // Only handle clicks on the slide content, not navigation buttons
      const target = e.target as HTMLElement;
      if (!target.closest('button')) {
        handleReveal();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && revealStep < maxSteps) {
        e.preventDefault();
        handleReveal();
      }
    };

    window.addEventListener('click', handleClick);
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('click', handleClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isActive, handleReveal, revealStep]);

  // Calculate vortex opacity based on reveal step
  const vortexOpacity = 1 - (revealStep * 0.2); // 1 -> 0.8 -> 0.6 -> 0.4

  return (
    <div className="flex flex-col h-full cursor-pointer select-none">
      <h2 className="text-5xl font-black text-gray-900 mb-8 tracking-tight leading-tight">{data.headline}</h2>
      
      <div className="grid grid-cols-12 gap-8 flex-1">
        {/* Left - Jessica Photo */}
        <div className="col-span-4 flex flex-col">
          <div className="relative h-full rounded-[32px] overflow-hidden shadow-2xl border-4 border-white">
            <img 
              src={data.photoUrl} 
              className="w-full h-full object-cover" 
              alt="Jessica"
              onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1200"; }} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#6B2FBF]/70 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="text-white text-2xl font-black">{data.name}</div>
              <div className="text-white/70 font-bold text-sm">{data.role}</div>
            </div>
          </div>
        </div>

        {/* Right - Chaos Vortex with Stats */}
        <div className="col-span-8 relative rounded-[32px] overflow-hidden shadow-2xl bg-gray-900">
          {/* Maze Background Image - dims as stats appear */}
          <motion.div 
            className="absolute inset-0 flex items-center justify-center bg-gray-900"
            animate={{ opacity: vortexOpacity }}
            transition={{ duration: 0.5 }}
          >
            <img 
              src="/social-media-maze.png" 
              className="max-w-full max-h-full object-contain"
              alt="Social Media Maze"
            />
          </motion.div>
          
          {/* Dark overlay - increases as stats appear */}
          <motion.div 
            className="absolute inset-0 bg-black"
            animate={{ opacity: revealStep * 0.15 }}
            transition={{ duration: 0.5 }}
          />
          
          {/* Stats Container - Centered */}
          <div className="relative z-10 h-full flex flex-col items-center justify-center text-center p-8">
            
            {/* Stat 1: 2.6M Businesses */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={revealStep >= 1 ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mb-6"
            >
              <div className="text-8xl font-black text-white drop-shadow-2xl">2.6M</div>
              <div className="text-xl font-bold text-white/90 uppercase tracking-widest">Businesses in North America</div>
            </motion.div>

            {/* Stat 2: $52B Spent */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={revealStep >= 2 ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mb-6"
            >
              <div className="text-8xl font-black text-[#FFB100] drop-shadow-2xl">$52B</div>
              <div className="text-xl font-bold text-white/90 uppercase tracking-widest">Spent Annually on Marketing</div>
            </motion.div>

            {/* Stat 3: Only 18% Confident */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={revealStep >= 3 ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="bg-red-500/90 backdrop-blur-sm px-10 py-5 rounded-2xl shadow-2xl"
            >
              <div className="text-6xl font-black text-white">Only 18%</div>
              <div className="text-lg font-bold text-white/90 uppercase tracking-widest">Feel Confident It&apos;s Working</div>
            </motion.div>


          </div>
        </div>
      </div>
    </div>
  );
};
