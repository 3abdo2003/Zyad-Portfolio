import React from 'react';
import { DESIGNER_INFO } from '../data/projectsData';
import { Film, ArrowUpRight } from 'lucide-react';

interface AboutSectionProps {
  onNavigateToContact: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigateToContact }) => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full scroll-mt-20">
      
      {/* Section Header */}
      <div className="mb-14 border-b border-gray-200 pb-6">
        <div className="flex items-center space-x-2 text-black font-mono text-xs tracking-[0.2em] font-bold mb-2">
          <Film className="w-4 h-4 text-black" />
          <span>About</span>
        </div>
      </div>

      {/* Grid: Bio & Image Portrait */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Portrait / Reel Graphic */}
        <div className="lg:col-span-5 relative">
          <div className="relative aspect-[4/5] w-full rounded-lg overflow-hidden border border-gray-200 bg-gray-100 shadow-md">
            <img
              src="/images/Ziad.png"
              alt={DESIGNER_INFO.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
          </div>
        </div>

        {/* Right Column: Bio Narrative */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] leading-tight tracking-tight">
            I’m Zyad Waleed, an Egyptian Director and storyboard artist with a passion for visual storytelling and traditional 2D animation.
          </h3>

          <div className="space-y-4 text-gray-700 text-base leading-relaxed">
            <p>
              I graduated from the Faculty of Fine Arts, where I developed my skills in hand-drawn, frame-by-frame animation.
            </p>

            <p>
              I spent two years working at NADY studio as a 2D Animator and FX Animator, contributing to various animation projects, and also worked on Kuwait’s first-ever animated feature film. Alongside my studio work, I have worked as a freelance children’s book illustrator for ABJAD Lebanon.
            </p>

            <p>
              I currently work at Pictor as a Director, Story Artist, and Animator. My work is driven by a strong interest in storytelling, human emotions, and philosophical themes, with a particular focus on exploring meaningful experiences through visual expression.
            </p>

            <p>
              My graduation film, Rahil, reflects these interests through a personal exploration of mortality, loss, and acceptance.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-4">
            <button
              id="about-hire-me-btn"
              onClick={onNavigateToContact}
              className="px-6 py-3 rounded-lg bg-black text-white font-bold text-xs uppercase tracking-wider hover:bg-neutral-800 shadow-sm transition-all flex items-center space-x-2 cursor-pointer"
            >
              <span>Contact Me</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

    </section>
  );
};


