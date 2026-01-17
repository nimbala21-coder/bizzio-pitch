'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { PITCH_DATA } from '../../content';

export const VisionSlide: React.FC<SlideProps> = ({ isActive }) => {
  const data = PITCH_DATA.vision;
  const [revealStep, setRevealStep] = useState(0);
  const maxSteps = 4;

  // Reset when slide becomes inactive
  useEffect(() => {
    if (!isActive) {
      setRevealStep(0);
    }
  }, [isActive]);

  // Handle click to reveal
  const handleReveal = useCallback(() => {
    if (revealStep < maxSteps) {
      setRevealStep(prev => prev + 1);
    }
  }, [revealStep]);

  // Listen for clicks and Enter key
  useEffect(() => {
    if (!isActive) return;

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('button') && !target.closest('a')) {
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

  return (
    <div className="flex flex-col h-full justify-between cursor-pointer select-none relative pt-4">
      
      {/* Faded Jessica headshot background */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full overflow-hidden opacity-[0.10] pointer-events-none">
        <img 
          src="/jessica.jpg" 
          alt="" 
          className="w-full h-full object-cover object-top grayscale"
        />
      </div>

      {/* Main Content - Centered */}
      <div className="flex-1 flex flex-col justify-center">
        {/* Top Section - Headline (revealed in parts) */}
        <div className="text-center mb-6 relative z-10">
          {/* Part 1: "You know a Jessica." - Always visible */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-5xl font-black text-gray-900 tracking-tight">
              You know a Jessica.
            </span>
          </motion.div>

          {/* Part 2: Subheadline - Click 1 */}
          <motion.p 
            className="text-xl text-[#6B2FBF] font-medium max-w-3xl mx-auto leading-relaxed mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: revealStep >= 1 ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          >
            {data.subheadline}
          </motion.p>

          {/* Part 3: "They deserve to be seen." - Click 2 */}
          <motion.div
            className="mt-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: revealStep >= 2 ? 1 : 0, scale: revealStep >= 2 ? 1 : 0.9 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-5xl font-black text-[#FFB100] tracking-tight">
              They deserve to be seen.
            </span>
          </motion.div>
        </div>

        {/* Mission Statement - Click 3 */}
        <motion.div 
          className="bg-[#6B2FBF] rounded-[24px] p-8 text-center shadow-xl mt-4 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: revealStep >= 3 ? 1 : 0, y: revealStep >= 3 ? 0 : 20 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-2xl font-bold text-white leading-snug">
            {data.mission}
          </p>
        </motion.div>
      </div>

      {/* The Ask - Click 4 (footer-style, lighter weight) */}
      <motion.div 
        className="border-t border-gray-200 pt-4 pb-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: revealStep >= 4 ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-center gap-6 text-center">
          <span className="text-[#6B2FBF] font-bold text-sm uppercase tracking-widest">
            {data.ask.title}
          </span>
          <span className="text-gray-300">|</span>
          <span className="text-2xl font-bold text-gray-700">{data.ask.amount}</span>
          <span className="text-gray-400 font-medium">{data.ask.purpose}</span>
          <span className="text-gray-300">|</span>
          <span className="text-[#FFB100] font-semibold text-sm">{data.ask.note}</span>
        </div>
      </motion.div>

    </div>
  );
};
