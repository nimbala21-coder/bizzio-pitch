'use client';

import React from 'react';
import { SlideProps } from '../../types';
import { PITCH_DATA } from '../../content';
import { Target, ArrowRight, CheckCircle2 } from 'lucide-react';

export const BusinessMarketSlide: React.FC<SlideProps> = ({ isActive }) => {
  const data = PITCH_DATA.market;
  return (
    <div className="flex flex-col h-full">
      <h2 className="text-5xl font-black text-gray-900 mb-8 tracking-tight">{data.headline}</h2>
      
      <div className="grid grid-cols-2 gap-10 flex-1">
        {/* Left - Market Sequence */}
        <div className="flex flex-col">
          <div className="flex items-center gap-3 mb-4 text-[#6B2FBF] font-black text-xs uppercase tracking-[0.2em]">
            <Target className="w-4 h-4" /> Market Sequence (Bowling Pin Strategy)
          </div>
          
          <div className="space-y-3 flex-1">
            {data.pins.map((pin, i) => (
              <div key={i} className={`p-4 rounded-[20px] flex items-center justify-between border-2 ${pin.status === 'knotted' ? 'bg-[#6B2FBF] border-[#6B2FBF] text-white' : 'bg-white border-gray-100 text-gray-400'}`}>
                <div>
                  <div className="text-lg font-black">{pin.label}</div>
                  <div className="text-xs uppercase font-bold tracking-widest opacity-80">{pin.detail}</div>
                </div>
                {pin.status === 'knotted' ? <CheckCircle2 className="w-5 h-5 text-[#FFB100]" /> : <ArrowRight className="w-5 h-5 opacity-30" />}
              </div>
            ))}
          </div>

          </div>

        {/* Right - Pricing & Rationale */}
        <div className="flex flex-col gap-6">
          {/* Pricing */}
          <div className="bg-gray-50 rounded-[28px] p-6 border">
            <h3 className="text-lg font-black text-gray-900 mb-4 text-center uppercase tracking-widest">Simple, Scalable Pricing</h3>
            <div className="grid grid-cols-2 gap-4">
              {data.pricing.map((tier, i) => (
                <div key={i} className="bg-white p-5 rounded-[20px] border text-center shadow-sm">
                  <div className="text-3xl font-black text-[#6B2FBF] mb-1">{tier.price}</div>
                  <div className="text-base font-black text-gray-900">{tier.name}</div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">{tier.detail}</div>
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-gray-500 mt-4 italic">Costs less than one filled appointment/month.</p>
          </div>

          {/* Why Canada First */}
          <div className="bg-white rounded-[28px] p-6 border flex-1">
            <h3 className="text-lg font-black text-gray-900 mb-4 uppercase tracking-widest">Why Canada First?</h3>
            <div className="space-y-3">
              {data.rationale.map((r, i) => (
                <div key={i} className="flex items-center gap-4 p-3 bg-gray-50 rounded-[16px]">
                  <span className="text-2xl shrink-0">{r.icon}</span>
                  <div>
                    <div className="text-sm font-black text-gray-900">{r.title}</div>
                    <div className="text-xs font-bold text-gray-400 uppercase">{r.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
