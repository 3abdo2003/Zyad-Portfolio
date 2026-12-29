import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionId, Project } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkSection } from './components/WorkSection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PageSkeleton } from './components/PageSkeleton';
import { warmProjectMediaCache } from './utils/videoCache';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState<SectionId>('work');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!isLoading) {
      warmProjectMediaCache();
    }
  }, [isLoading]);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else if (!selectedProject) {
      document.body.style.overflow = 'auto';
    }
    return () => {
      if (!selectedProject) {
        document.body.style.overflow = 'auto';
      }
    };
  }, [isLoading, selectedProject]);

  const handleHeroVideoReady = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleNavigate = (section: SectionId) => {
    if (section === 'work' && activeSection !== 'work') {
      setIsLoading(true);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setActiveSection(section);
  };

  const handleScrollToWork = () => {
    const workElem = document.getElementById('work');
    if (workElem) {
      workElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfdfd] text-[#1a1a1a] font-sans selection:bg-black selection:text-white antialiased flex flex-col justify-between overflow-x-hidden">
      {/* Loading Skeleton Overlay until Hero video starts playing (>= 0.1s) */}
      <AnimatePresence>
        {isLoading && <PageSkeleton key="page-skeleton" />}
      </AnimatePresence>

      <div className="flex flex-col min-h-screen">
        {/* Fixed Navigation Bar */}
        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />

        {/* Dynamic Page Views */}
        <main className="flex-1">
          <AnimatePresence mode="wait">
            {activeSection === 'work' && (
              <motion.div
                key="work-page"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                <Hero
                  onScrollToWork={handleScrollToWork}
                  onVideoReady={handleHeroVideoReady}
                />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="border-b border-gray-200" />
                </div>
                <WorkSection onSelectProject={(project) => setSelectedProject(project)} />
              </motion.div>
            )}

            {activeSection === 'about' && (
              <motion.div
                key="about-page"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10, transition: { duration: isLoading ? 0 : 0.25 } }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="pt-24 sm:pt-28"
              >
                <AboutSection onNavigateToContact={() => handleNavigate('contact')} />
              </motion.div>
            )}

            {activeSection === 'contact' && (
              <motion.div
                key="contact-page"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10, transition: { duration: isLoading ? 0 : 0.25 } }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="pt-24 sm:pt-28"
              >
                <ContactSection />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Footer */}
        <Footer onNavigate={handleNavigate} />
      </div>

      {/* Project Detail Overlay Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(project) => setSelectedProject(project)}
        onNavigateToContact={() => handleNavigate('contact')}
      />
    </div>
  );
}
