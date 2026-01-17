'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { PITCH_DATA } from '../../content';
import { CheckCircle, XCircle, DollarSign } from 'lucide-react';

export const MeetJessicaSlide: React.FC<SlideProps> = ({ isActive }) => {
  const data = PITCH_DATA.jessica;
  const [revealStep, setRevealStep] = useState(0);
  const [strikeIndex, setStrikeIndex] = useState(-1);
  const maxSteps = 3;

  // Reset when slide becomes inactive
  useEffect(() => {
    if (!isActive) {
      setRevealStep(0);
      setStrikeIndex(-1);
    }
  }, [isActive]);

  // Handle click to reveal next section
  const handleReveal = useCallback(() => {
    if (revealStep < maxSteps) {
      setRevealStep(prev => prev + 1);
    }
  }, [revealStep]);

  // Auto-strikethrough animation when "Not Her Focus" is revealed
  useEffect(() => {
    if (revealStep === 3 && strikeIndex < data.struggles.length - 1) {
      const timer = setTimeout(() => {
        setStrikeIndex(prev => prev + 1);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [revealStep, strikeIndex, data.struggles.length]);

  // Listen for clicks and Enter key
  useEffect(() => {
    if (!isActive) return;

    const handleClick = (e: MouseEvent) => {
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

  return (
    <div className="flex flex-col h-full cursor-pointer select-none">
      <h2 className="text-5xl font-black text-gray-900 mb-6">Meet Jessica. <span className="text-[#6B2FBF] font-light">This is her world.</span></h2>
      
      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
        {/* Left - Photo */}
        <div className="col-span-4 relative">
          <div className="relative h-full rounded-[32px] overflow-hidden shadow-xl border-4 border-white bg-gray-100">
            <img 
              src={data.photoUrl} 
              alt="Jessica" 
              className="w-full h-full object-cover"
              onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1200"; }}
            />
            {/* Removed location and rent from photo */}
            <div className="absolute bottom-4 left-4 right-4 p-4 bg-[#6B2FBF]/90 rounded-2xl text-white">
              <div className="text-xs font-black uppercase tracking-widest mb-1 italic">Active Solopreneur</div>
              <div className="text-lg font-black">{data.role}</div>
            </div>
          </div>
        </div>

        {/* Right - Content */}
        <div className="col-span-8 flex flex-col gap-4 min-h-0">
          
          {/* Row 1: On Her Mind This Week */}
          <motion.div 
            className="bg-white border-2 border-[#FFB100]/30 p-5 rounded-[24px] shadow-lg relative"
            initial={{ opacity: 0.3 }}
            animate={{ opacity: revealStep >= 1 ? 1 : 0.3 }}
            transition={{ duration: 0.4 }}
          >
            {/* Rent badge - appears with content */}
            <motion.div 
              className="absolute top-4 right-4 bg-gray-100 px-3 py-1 rounded-lg flex items-center gap-2 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: revealStep >= 1 ? 1 : 0 }}
              transition={{ duration: 0.4 }}
            >
              <DollarSign className="text-green-600 w-4 h-4" />
              <span className="font-bold text-gray-700">{data.rent} rent</span>
            </motion.div>
            <h3 className="text-[#FFB100] font-black text-xl mb-3 tracking-tighter">On Her Mind This Week:</h3>
            <motion.ul 
              className="space-y-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: revealStep >= 1 ? 1 : 0 }}
              transition={{ duration: 0.4 }}
            >
              {data.priorities.map((p, i) => (
                <li key={i} className="flex items-center gap-3 text-lg font-bold">
                  <div className="w-2 h-2 rounded-full bg-[#FFB100] shrink-0" />
                  {p}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Row 2: Masters & Not Her Focus */}
          <div className="grid grid-cols-2 gap-4 flex-1 min-h-0">
            
            {/* What She Masters */}
            <motion.div 
              className="bg-white p-5 rounded-[24px] border shadow-sm overflow-hidden"
              initial={{ opacity: 0.3 }}
              animate={{ opacity: revealStep >= 2 ? 1 : 0.3 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="text-[#6B2FBF] font-black text-base mb-3 flex items-center gap-2 uppercase tracking-widest">
                <CheckCircle className="w-5 h-5" /> What She Masters
              </h3>
              <motion.ul 
                className="space-y-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: revealStep >= 2 ? 1 : 0 }}
                transition={{ duration: 0.4 }}
              >
                {data.masters.map((m, i) => (
                  <li key={i} className="text-lg font-bold text-gray-800">✓ {m}</li>
                ))}
              </motion.ul>
            </motion.div>

            {/* Not Her Focus */}
            <motion.div 
              className="bg-gray-100 p-5 rounded-[24px] border overflow-hidden"
              initial={{ opacity: 0.3 }}
              animate={{ opacity: revealStep >= 3 ? 1 : 0.3 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="text-gray-400 font-black text-base mb-3 flex items-center gap-2 uppercase tracking-widest">
                <XCircle className="w-5 h-5" /> Not Her Focus
              </h3>
              <motion.ul 
                className="space-y-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: revealStep >= 3 ? 1 : 0 }}
                transition={{ duration: 0.4 }}
              >
                {data.struggles.map((s, i) => (
                  <li key={i} className="text-lg font-bold text-gray-500 relative">
                    <span className={strikeIndex >= i ? 'line-through decoration-red-500 decoration-2' : ''}>
                      ✗ {s}
                    </span>
                    {strikeIndex === i && (
                      <motion.span
                        className="absolute left-0 right-0 h-0.5 bg-red-500 top-1/2"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.3 }}
                        style={{ transformOrigin: 'left' }}
                      />
                    )}
                  </li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </div>
      </div>

    </div>
  );
};
