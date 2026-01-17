'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react';
import { BizzioLogo } from './components/Logo';
import { WelcomeSlide } from './components/Slides/Welcome';
import { MeetJessicaSlide } from './components/Slides/MeetJessica';
import { JessicaSlide } from './components/Slides/Jessica';
import { StructuralMismatchSlide } from './components/Slides/StructuralMismatch';
import { DemoSlide } from './components/Slides/Demo';
import { ValidationSlide } from './components/Slides/Validation';
import { CompetitiveLandscapeSlide } from './components/Slides/CompetitiveLandscape';
import { BusinessMarketSlide } from './components/Slides/BusinessMarket';
import { TeamSlide } from './components/Slides/Team';
import { VisionSlide } from './components/Slides/Vision';
import { QandASlide } from './components/Slides/QandA';

const SLIDES = [
  { id: 'welcome', component: WelcomeSlide },
  { id: 'meet-jessica', component: MeetJessicaSlide },
  { id: 'jessica-context', component: JessicaSlide },
  { id: 'mismatch', component: StructuralMismatchSlide },
  { id: 'demo', component: DemoSlide },
  { id: 'validation', component: ValidationSlide },
  { id: 'competitive-landscape', component: CompetitiveLandscapeSlide },
  { id: 'business-market', component: BusinessMarketSlide },
  { id: 'team', component: TeamSlide },
  { id: 'vision', component: VisionSlide },
  { id: 'qanda', component: QandASlide },
];

export default function BizzioPitchDeck() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const nextSlide = useCallback(() => setCurrentSlide(s => Math.min(s + 1, SLIDES.length - 1)), []);
  const prevSlide = useCallback(() => setCurrentSlide(s => Math.max(s - 1, 0)), []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      // Prevent Enter from triggering any browser default behavior (like exiting fullscreen)
      if (e.key === 'Enter') {
        e.preventDefault();
        // Enter is handled by individual slides for animations
        return;
      }
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      }
      // Prevent Escape from exiting fullscreen immediately
      if (e.key === 'Escape') {
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [nextSlide, prevSlide]);

  return (
    <div className="relative w-screen h-screen bg-[#f3f4f6] flex items-center justify-center overflow-hidden font-sans">
      <div className="relative w-full max-w-[177.78vh] aspect-video bg-white shadow-2xl overflow-hidden rounded-2xl">
        
        {/* Logo - Top Left */}
        <div className="absolute top-10 left-10 z-[100] p-2 bg-white/50 backdrop-blur-md rounded-2xl">
          <BizzioLogo showText={currentSlide > 0} />
        </div>

        {/* Progress Dots + Slide Counter - Top Right */}
        <div className="absolute top-12 right-12 z-[100] flex items-center gap-6">
           <div className="flex gap-1">
             {SLIDES.map((_, i) => (
               <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === currentSlide ? 'w-4 bg-bizzio-purple' : 'w-1 bg-gray-200'}`} />
             ))}
           </div>
           <div className="font-black text-gray-400 text-xs tracking-widest uppercase">
             {currentSlide + 1} / {SLIDES.length}
           </div>
        </div>

        {/* Slides */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 z-10 pt-28 pb-16 px-16 lg:px-24 flex flex-col"
          >
            {React.createElement(SLIDES[currentSlide].component, { isActive: true })}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Controls - Bottom Right */}
        <div className="absolute bottom-10 right-10 flex items-center gap-4 z-50 opacity-20 hover:opacity-100 transition-opacity duration-300">
          <div className="flex bg-white/90 backdrop-blur-xl rounded-2xl border p-1 shadow-xl">
            <button 
              onClick={prevSlide} 
              disabled={currentSlide === 0}
              className="p-3 hover:bg-gray-100 rounded-xl disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={nextSlide} 
              disabled={currentSlide === SLIDES.length - 1}
              className="p-3 hover:bg-gray-100 rounded-xl disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
          <button 
            onClick={toggleFullscreen} 
            className="p-4 bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl hover:bg-gray-100 transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-6 h-6" /> : <Maximize2 className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </div>
  );
}
