'use client';

import React from 'react';
import { SlideProps } from '../../types';
import { PITCH_DATA } from '../../content';

export const TeamSlide: React.FC<SlideProps> = ({ isActive }) => {
  const members = PITCH_DATA.team.members;
  const topRow = members.slice(0, 3);
  const bottomRow = members.slice(3, 5);

  const MemberCard = ({ member }: { member: typeof members[0] }) => (
    <div className="flex flex-col items-center text-center">
      {/* Photo */}
      <div className="w-36 h-36 rounded-full overflow-hidden mb-4 shadow-2xl border-4 border-white bg-gradient-to-br from-[#6B2FBF] to-purple-500">
        <img 
          src={member.photo} 
          alt={member.name}
          className="w-full h-full object-cover"
          onError={(e) => { 
            (e.target as HTMLImageElement).style.display = 'none';
            (e.target as HTMLImageElement).parentElement!.innerHTML = `<span class="flex items-center justify-center w-full h-full text-5xl font-black text-white/30">${member.name.charAt(0)}</span>`;
          }}
        />
      </div>

      {/* Name + Flag */}
      <div className="flex items-center gap-2">
        <span className="text-2xl">{member.flag}</span>
        <h3 className="text-xl font-black text-gray-900">{member.name}</h3>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full">
      {/* MIT Badge */}
      <div className="flex justify-center mb-4">
        <div className="bg-white px-8 py-3 rounded-[20px] shadow-xl border flex items-center gap-6">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/MIT_logo.svg/1280px-MIT_logo.svg.png" 
            className="h-7 opacity-70 grayscale" 
            alt="MIT Logo" 
          />
          <div className="text-gray-900 font-black text-base tracking-tight uppercase">MIT EPGM</div>
        </div>
      </div>

      {/* Headline */}
      <h2 className="text-5xl font-black text-gray-900 mb-8 tracking-tight text-center">{PITCH_DATA.team.headline}</h2>

      {/* Team Grid - 3 on top, 2 on bottom */}
      <div className="flex-1 flex flex-col justify-center gap-10">
        {/* Top Row - 3 members */}
        <div className="flex justify-center gap-16">
          {topRow.map((member, i) => (
            <MemberCard key={i} member={member} />
          ))}
        </div>

        {/* Bottom Row - 2 members (centered) */}
        <div className="flex justify-center gap-20">
          {bottomRow.map((member, i) => (
            <MemberCard key={i} member={member} />
          ))}
        </div>
      </div>
    </div>
  );
};
