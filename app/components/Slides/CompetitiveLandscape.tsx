'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideProps } from '../../types';
import { CheckCircle } from 'lucide-react';

export const CompetitiveLandscapeSlide: React.FC<SlideProps> = ({ isActive }) => {
  const [showWhy, setShowWhy] = useState(false);

  // Reset when slide becomes inactive
  useEffect(() => {
    if (!isActive) {
      setShowWhy(false);
    }
  }, [isActive]);

  // Handle click to reveal
  const handleReveal = useCallback(() => {
    if (!showWhy) {
      setShowWhy(true);
    }
  }, [showWhy]);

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
      if (e.key === 'Enter' && !showWhy) {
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
  }, [isActive, handleReveal, showWhy]);

  const bulletPoints = [
    { text: "Low Friction", detail: "Under 2 minutes, not 30+" },
    { text: "High Orchestration", detail: "All platforms, one tap" },
    { text: "Built for micro-businesses", detail: "Not retrofitted" },
  ];

  return (
    <div className="flex flex-col h-full cursor-pointer select-none relative">
      
      {/* Title - Changes based on state */}
      <AnimatePresence mode="wait">
        {!showWhy ? (
          <motion.h2 
            key="landscape-title"
            className="text-5xl font-black text-gray-900 mb-8 tracking-tight text-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            The Competitive Landscape
          </motion.h2>
        ) : (
          <motion.h2 
            key="why-title"
            className="text-5xl text-[#6B2FBF] mb-8 tracking-tight text-center font-light"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <span className="font-light">Why</span> <span className="font-black">We Win</span>
          </motion.h2>
        )}
      </AnimatePresence>
      
      {/* Main Content Area */}
      <div className="flex-1 w-full flex items-center justify-center relative">
        
        {/* Competition Image - Only shown before transition */}
        {!showWhy && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <img 
              src="/competition.png" 
              alt="Competitive Landscape Matrix"
              className="max-h-full max-w-full object-contain rounded-2xl shadow-xl"
              onError={(e) => { 
                (e.target as HTMLImageElement).src = "/competition.jpg";
              }}
            />
          </motion.div>
        )}

        {/* Why We Win Content - Centered, bigger text */}
        <AnimatePresence>
          {showWhy && (
            <motion.div
              className="relative z-10 flex flex-col items-center justify-center text-center w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {/* Bullet Points - Bigger, centered, more spacing */}
              <div className="space-y-12">
                {bulletPoints.map((point, i) => (
                  <motion.div 
                    key={i}
                    className="flex items-center justify-center gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 + (i * 0.15) }}
                  >
                    <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                      <CheckCircle className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-left">
                      <span className="text-3xl font-black text-gray-900">{point.text}</span>
                      <span className="text-3xl text-gray-500 font-normal"> — {point.detail}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Bottom Quote - Just text, no box */}
              <motion.p
                className="text-2xl text-[#FFB100] italic font-medium mt-16"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.85 }}
              >
                "Everyone else makes you choose: Easy OR Complete. We're both."
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
};
