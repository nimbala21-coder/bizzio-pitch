'use client';

import React from 'react';
import { SlideProps } from '../../types';
import { PITCH_DATA } from '../../content';
import { Monitor, Smartphone, ArrowRight } from 'lucide-react';

export const StructuralMismatchSlide: React.FC<SlideProps> = ({ isActive }) => {
  const data = PITCH_DATA.mismatch;
  return (
    <div className="flex flex-col h-full">
      <h2 className="text-5xl font-black text-gray-900 mb-10 tracking-tight">{data.headline}</h2>
      <div className="grid grid-cols-12 gap-12 flex-1">
        <div className="col-span-5 flex flex-col justify-center bg-gray-50 rounded-[56px] p-16 border">
           <div className="flex items-center gap-6 mb-12"><div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg"><Monitor className="text-gray-300 w-8 h-8" /></div><h3 className="text-3xl font-black text-gray-400">{data.desk.title}</h3></div>
           <ul className="space-y-6 mb-12">{data.desk.points.map((p, i) => <li key={i} className="flex items-center gap-4 text-2xl font-bold text-gray-300"><div className="w-2 h-2 rounded-full bg-gray-200" />{p}</li>)}</ul>
           <p className="text-2xl text-gray-300 font-medium italic">&quot;{data.desk.italic}&quot;</p>
        </div>
        <div className="col-span-7 flex flex-col justify-center bg-[#6B2FBF] rounded-[56px] p-20 text-white shadow-2xl relative overflow-hidden">
           <div className="relative z-10 flex items-center gap-6 mb-12"><div className="w-20 h-20 bg-white/20 backdrop-blur-2xl rounded-[32px] flex items-center justify-center border border-white/30"><Smartphone className="text-[#FFB100] w-10 h-10" /></div><div><div className="text-sm font-black text-purple-200 uppercase tracking-widest mb-1">{data.chair.title}</div><div className="text-4xl font-black">{data.chair.subtitle}</div></div></div>
           <ul className="relative z-10 space-y-8 mb-16">{data.chair.points.map((p, i) => <li key={i} className="flex items-center gap-6 text-3xl font-black"><div className="bg-[#FFB100] p-1 rounded-full"><ArrowRight className="w-6 h-6 text-white" /></div>{p}</li>)}</ul>
           <div className="relative z-10 text-4xl font-black text-[#FFB100] tracking-tight">{data.chair.orangeText}</div>
        </div>
      </div>
    </div>
  );
};
