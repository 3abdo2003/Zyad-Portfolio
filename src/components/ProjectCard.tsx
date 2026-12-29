import React from 'react';
import { Project } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  return (
    <div
      id={`project-card-${project.id}`}
      onClick={() => onSelect(project)}
      className="group flex flex-col w-full rounded-xl overflow-hidden bg-white md:bg-black border border-gray-200 hover:border-black transition-all duration-500 shadow-sm hover:shadow-2xl cursor-pointer select-none md:relative md:aspect-[16/10]"
    >
      {/* Cover Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black md:absolute md:inset-0 md:aspect-auto">
        <img
          src={encodeURI(project.coverImage)}
          alt={project.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 ease-out md:group-hover:scale-105"
        />
      </div>

      {/* Mobile Info Bar (Always visible on mobile, no hover required) */}
      <div className="md:hidden flex-1 flex items-center justify-between gap-3 px-4 py-3.5 bg-white border-t border-gray-100">
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-black text-[#1a1a1a] tracking-tight leading-snug truncate">
            {project.title}
          </h3>
          {project.subtitle && (
            <p className="text-xs text-gray-500 font-medium mt-0.5 truncate">
              {project.subtitle}
            </p>
          )}
        </div>
        <div className="shrink-0 w-9 h-9 rounded-lg bg-gray-100 text-[#1a1a1a] flex items-center justify-center border border-gray-200 group-active:bg-black group-active:text-white transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>

      {/* Desktop Only: Dark Overlay - Hidden by default, shown on hover */}
      <div className="hidden md:block absolute inset-0 bg-black/75 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Desktop Only: Hover Text Content - Centered in the middle */}
      <div className="hidden md:flex absolute inset-0 p-6 flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
        {/* Title */}
        <h3 className="text-2xl lg:text-3xl font-black text-white tracking-tight leading-snug transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 line-clamp-2">
          {project.title}
        </h3>

        {/* Subname / Subtitle */}
        {project.subtitle && (
          <p className="text-sm text-gray-200 font-medium mt-1.5 max-w-xs line-clamp-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">
            {project.subtitle}
          </p>
        )}

        {/* Arrow in the middle below */}
        <div className="mt-4 w-10 h-10 rounded-lg bg-white/15 backdrop-blur-md text-white flex items-center justify-center border border-white/30 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 group-hover:bg-white group-hover:text-black shadow-md">
          <ArrowUpRight className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};
