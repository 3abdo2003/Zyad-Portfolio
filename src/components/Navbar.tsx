import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionId } from '../types';
import { DESIGNER_INFO } from '../data/projectsData';
import { Menu, X, Instagram, Mail, Linkedin } from 'lucide-react';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scrolling when mobile sidebar is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  const navLinks: { id: SectionId; label: string }[] = [
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <>
      <header 
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled 
            ? 'bg-white/90 backdrop-blur-md border-b border-gray-200 py-3 shadow-xs' 
            : 'bg-white/70 backdrop-blur-md border-b border-gray-100 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Mobile: Hamburger Button on the LEFT */}
            <div className="flex md:hidden items-center">
              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 border border-gray-200 text-gray-800 hover:text-black cursor-pointer transition-colors"
                aria-label="Open Navigation Menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>

            {/* Desktop: Far Left Spacer to keep Middle precisely centered */}
            <div className="hidden md:block w-1/3" />

            {/* Middle: Name of the Designer */}
            <div 
              className="w-auto md:w-1/3 text-right md:text-center cursor-pointer group" 
              onClick={() => onNavigate('work')}
            >
              <span className="text-lg sm:text-xl font-black tracking-tight text-[#1a1a1a] group-hover:text-black transition-colors">
                {DESIGNER_INFO.name}
              </span>
            </div>

            {/* Desktop: Far Right: Work / About / Contact links */}
            <nav className="hidden md:flex items-center justify-end space-x-8 w-1/3 text-[11px] font-bold uppercase tracking-[0.2em]">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    id={`nav-link-${link.id}`}
                    onClick={() => onNavigate(link.id)}
                    className={`transition-all duration-200 cursor-pointer pb-0.5 relative ${
                      isActive 
                        ? 'text-black font-extrabold border-b-2 border-black' 
                        : 'text-gray-500 hover:text-black'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Sidebar (Opens from Left to Right, Main Video on Right) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            {/* Dimmed backdrop - Main video and content remain visible on the right */}
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            {/* Slide-out Sidebar Drawer on the Left */}
            <motion.aside
              key="mobile-sidebar"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="relative w-[78vw] max-w-[300px] h-full bg-white shadow-2xl flex flex-col justify-between p-6 border-r border-gray-200 z-10"
              aria-label="Mobile Navigation Sidebar"
            >
              <div>
                {/* Sidebar Header: Title and Close button */}
                <div className="flex items-center justify-between pb-5 border-b border-gray-100">
                  <span className="text-base font-black tracking-tight text-black">
                    {DESIGNER_INFO.name}
                  </span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-black transition-colors cursor-pointer"
                    aria-label="Close Navigation Menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Navigation Links */}
                <nav className="flex flex-col space-y-2 mt-6">
                  {navLinks.map((link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <button
                        key={link.id}
                        id={`mobile-nav-${link.id}`}
                        onClick={() => {
                          onNavigate(link.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-left text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
                          isActive
                            ? 'bg-black text-white shadow-xs'
                            : 'text-gray-700 hover:text-black hover:bg-gray-100'
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Sidebar Footer with Social Links */}
              <div className="pt-6 border-t border-gray-100">
                <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-3">
                  Connect
                </p>
                <div className="flex items-center space-x-3">
                  <a
                    href="https://www.instagram.com/zyadwaleeds.art?evlk=MWZuN3NuNzlqM3k5Mw=="
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-9 h-9 rounded-full bg-gray-100 hover:bg-black hover:text-white text-gray-800 transition-all flex items-center justify-center border border-gray-200 shadow-2xs"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${DESIGNER_INFO.email || 'Zyadwz20033@gmail.com'}`}
                    aria-label="Gmail"
                    className="w-9 h-9 rounded-full bg-gray-100 hover:bg-black hover:text-white text-gray-800 transition-all flex items-center justify-center border border-gray-200 shadow-2xs"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-9 h-9 rounded-full bg-gray-100 hover:bg-black hover:text-white text-gray-800 transition-all flex items-center justify-center border border-gray-200 shadow-2xs"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
