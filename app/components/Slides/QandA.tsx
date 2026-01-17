'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { PITCH_DATA } from '../../content';
import { Mail, Globe, MessageCircle } from 'lucide-react';

export const QandASlide: React.FC<SlideProps> = ({ isActive }) => {
  const contact = PITCH_DATA.vision.contact;
  
  return (
    <div className="flex flex-col h-full items-center justify-center relative">
      
      {/* Faded Jessica headshot background - same as Vision slide */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full overflow-hidden opacity-[0.08] pointer-events-none">
        <img 
          src="/jessica.jpg" 
          alt="" 
          className="w-full h-full object-cover object-top grayscale"
        />
      </div>

      {/* Main Content */}
      <motion.div 
        className="text-center relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={isActive ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        {/* Icon */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isActive ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <MessageCircle className="w-20 h-20 text-[#6B2FBF] mx-auto" strokeWidth={1.5} />
        </motion.div>

        {/* Headline */}
        <motion.h2 
          className="text-7xl font-black text-gray-900 tracking-tight mb-4"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          Questions?
        </motion.h2>

        <motion.p 
          className="text-2xl text-gray-500 font-medium mb-16"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          We'd love to hear from you.
        </motion.p>

        {/* Contact Info */}
        <motion.div 
          className="flex items-center justify-center gap-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          {/* Email */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#6B2FBF]/10 rounded-xl flex items-center justify-center">
              <Mail className="w-6 h-6 text-[#6B2FBF]" />
            </div>
            <span className="text-lg font-semibold text-gray-700">{contact.email}</span>
          </div>

          {/* Divider */}
          <div className="w-px h-10 bg-gray-200"></div>

          {/* Website */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#6B2FBF]/10 rounded-xl flex items-center justify-center">
              <Globe className="w-6 h-6 text-[#6B2FBF]" />
            </div>
            <span className="text-lg font-semibold text-gray-700">{contact.website}</span>
          </div>
        </motion.div>

        {/* Logo at bottom */}
        <motion.div 
          className="mt-16 flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-[#6B2FBF] rounded-lg flex items-center justify-center">
              <span className="text-[#FFB100] font-black text-xl">b</span>
            </div>
            <span className="text-2xl font-black text-[#6B2FBF]">bizzio</span>
          </div>
          <span className="text-lg font-semibold text-[#FFB100] tracking-wide">Vibe Marketing for Micro Businesses</span>
        </motion.div>
      </motion.div>
    </div>
  );
};

