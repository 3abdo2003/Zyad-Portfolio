import React from 'react';
import { Project } from '../types';
import { PROJECTS_DATA } from '../data/projectsData';
import { ProjectCard } from './ProjectCard';

interface WorkSectionProps {
  onSelectProject: (project: Project) => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({ onSelectProject }) => {
  return (
    <section id="work" className="py-12 sm:py-20 px-3 sm:px-6 lg:px-8 max-w-[1440px] mx-auto w-full scroll-mt-20">
      {/* Projects Grid - 1 Column Stacked on Phone, 2 on Tablet, 3 on Desktop */}
      <div className="grid gap-5 sm:gap-6 lg:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS_DATA.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
};
