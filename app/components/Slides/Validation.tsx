'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideProps } from '../../types';
import { Sparkles } from 'lucide-react';

export const ValidationSlide: React.FC<SlideProps> = ({ isActive }) => {
  const [showResults, setShowResults] = useState(false);

  // Reset when slide becomes inactive
  useEffect(() => {
    if (!isActive) {
      setShowResults(false);
    }
  }, [isActive]);

  // Handle click to reveal
  const handleReveal = useCallback(() => {
    if (!showResults) {
      setShowResults(true);
    }
  }, [showResults]);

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
      if (e.key === 'Enter' && !showResults) {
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
  }, [isActive, handleReveal, showResults]);

  return (
    <div className="flex flex-col h-full cursor-pointer select-none">
      {/* Headline */}
      <h2 className="text-4xl font-black text-gray-900 mb-6 tracking-tight text-center leading-tight">
        We picked the market most primed to adopt—and most likely to spread the word.
      </h2>
      
      {/* Two Column Layout */}
      <div className="grid grid-cols-2 gap-8 flex-1">
        
        {/* Left Column */}
        <div className="bg-gray-50 rounded-[32px] p-6 border flex flex-col overflow-hidden relative">
          <AnimatePresence mode="wait">
            {!showResults ? (
              /* Venn Diagram + Pills - Initial State */
              <motion.div
                key="venn"
                className="w-full h-full flex flex-col"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                {/* Three Pills */}
                <div className="flex flex-wrap gap-2 mb-4 justify-center">
                  <span className="bg-[#6B2FBF] text-white px-4 py-2 rounded-full font-bold text-sm">
                    Most Fragmented
                  </span>
                  <span className="bg-[#6B2FBF] text-white px-4 py-2 rounded-full font-bold text-sm">
                    Most Competitive
                  </span>
                  <span className="bg-[#6B2FBF] text-white px-4 py-2 rounded-full font-bold text-sm">
                    Most Digitally Dependent
                  </span>
                </div>
                
                {/* Venn Diagram */}
                <div className="flex-1 flex items-center justify-center">
                  <img 
                    src="/venn-diagram.png" 
                    alt="Market Venn Diagram"
                    className="max-h-full max-w-full object-contain"
                    onError={(e) => { 
                      (e.target as HTMLImageElement).src = "/venn-diagram.jpg";
                    }}
                  />
                </div>
              </motion.div>
            ) : (
              /* Flyer + Text Message - After Click (Overlapping Style) */
              <motion.div
                key="proof"
                className="w-full h-full relative"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                {/* Convention Flyer - Tilted, positioned left */}
                <motion.div 
                  className="absolute left-0 top-4 w-[55%] h-[85%] rounded-2xl shadow-2xl overflow-hidden border-4 border-white"
                  style={{ transform: 'rotate(-3deg)' }}
                  initial={{ opacity: 0, x: -30, rotate: -10 }}
                  animate={{ opacity: 1, x: 0, rotate: -3 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                >
                  <img 
                    src="/convention-flyer.png" 
                    alt="Convention Flyer"
                    className="w-full h-full object-contain bg-white"
                    onError={(e) => { 
                      (e.target as HTMLImageElement).src = "/convention-flyer.jpg";
                    }}
                  />
                </motion.div>

                {/* Text Message Screenshot - Tilted opposite, positioned right & lower */}
                <motion.div 
                  className="absolute right-0 bottom-0 w-[55%] h-[85%] rounded-2xl shadow-2xl overflow-hidden border-4 border-white"
                  style={{ transform: 'rotate(3deg)' }}
                  initial={{ opacity: 0, x: 30, rotate: 10 }}
                  animate={{ opacity: 1, x: 0, rotate: 3 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  <img 
                    src="/text-message.png" 
                    alt="Customer Text Message"
                    className="w-full h-full object-contain bg-white"
                    onError={(e) => { 
                      (e.target as HTMLImageElement).src = "/text-message.jpg";
                    }}
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column - Metrics (only visible after click) */}
        <AnimatePresence>
          {showResults && (
            <motion.div 
              className="flex flex-col gap-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="text-[#6B2FBF] font-black text-sm uppercase tracking-[0.2em] mb-2">
                Convention Pilot Results
              </div>
              
              {/* Metric Card 1 */}
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-[24px] p-6 text-white flex-1 flex flex-col justify-center">
                <div className="text-5xl font-black mb-1">87.5%</div>
                <div className="text-xl font-bold text-white/90">Sign-up Rate</div>
                <div className="text-sm text-white/70 font-medium">35 of 40 conversations</div>
              </div>
              
              {/* Metric Card 2 */}
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-[24px] p-6 text-white flex-1 flex flex-col justify-center">
                <div className="text-5xl font-black mb-1">100%</div>
                <div className="text-xl font-bold text-white/90">Switch Intent</div>
                <div className="text-sm text-white/70 font-medium">Willing to leave Canva/Buffer</div>
              </div>
              
              {/* Metric Card 3 */}
              <div className="bg-gradient-to-br from-[#6B2FBF] to-purple-600 rounded-[24px] p-6 text-white flex-1 flex flex-col justify-center">
                <div className="text-5xl font-black mb-1">&lt;2min</div>
                <div className="text-xl font-bold text-white/90">Approval Time</div>
                <div className="text-sm text-white/70 font-medium">Instant gratification</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        
      </div>

      {/* Bottom Banner - Only visible after click */}
      <AnimatePresence>
        {showResults && (
          <motion.div 
            className="mt-6 bg-[#FFB100] rounded-2xl py-5 px-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex items-center justify-center gap-3">
              <Sparkles className="w-6 h-6 text-white" />
              <span className="text-2xl font-black text-white">Create once. Publish everywhere.</span>
              <Sparkles className="w-6 h-6 text-white" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
