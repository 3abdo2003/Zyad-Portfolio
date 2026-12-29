import React from 'react';
import { Instagram, Mail, Linkedin } from 'lucide-react';
import { DESIGNER_INFO } from '../data/projectsData';
import { SectionId } from '../types';

interface FooterProps {
  onNavigate?: (section: SectionId) => void;
}

export const Footer: React.FC<FooterProps> = () => {
  return (
    <footer id="main-footer" className="bg-white border-t border-gray-200 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-center space-x-4">
        {/* Instagram Icon */}
        <a
          id="footer-instagram-btn"
          href="https://www.instagram.com/zyadwaleeds.art?evlk=MWZuN3NuNzlqM3k5Mw=="
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          title="Instagram"
          className="w-10 h-10 rounded-full bg-gray-100 hover:bg-black hover:text-white text-gray-800 transition-all flex items-center justify-center border border-gray-200 cursor-pointer shadow-xs group"
        >
          <Instagram className="w-4 h-4 group-hover:scale-110 transition-transform" />
        </a>

        {/* Gmail Icon */}
        <a
          id="footer-gmail-btn"
          href={`mailto:${DESIGNER_INFO.email || 'Zyadwz20033@gmail.com'}`}
          aria-label="Gmail"
          title="Gmail"
          className="w-10 h-10 rounded-full bg-gray-100 hover:bg-black hover:text-white text-gray-800 transition-all flex items-center justify-center border border-gray-200 cursor-pointer shadow-xs group"
        >
          <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
        </a>

        {/* LinkedIn Icon */}
        <a
          id="footer-linkedin-btn"
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          className="w-10 h-10 rounded-full bg-gray-100 hover:bg-black hover:text-white text-gray-800 transition-all flex items-center justify-center border border-gray-200 cursor-pointer shadow-xs group"
        >
          <Linkedin className="w-4 h-4 group-hover:scale-110 transition-transform" />
        </a>
      </div>
    </footer>
  );
};
