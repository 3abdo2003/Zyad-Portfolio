import React, { useEffect, useState } from 'react';
import { Project } from '../types';
import { ArrowLeft, Award, ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject?: (project: Project) => void;
  onNavigateToContact?: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const gallery = project?.galleryImages ?? [];
  const hasVideo = Boolean(project?.fullVideoUrl || project?.hoverVideoUrl);
  const isGalleryOnly = !hasVideo && gallery.length > 0;

  useEffect(() => {
    setLightboxIndex(null);
  }, [project?.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex !== null && gallery.length > 0) {
        if (e.key === 'Escape') {
          setLightboxIndex(null);
        } else if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) => (prev !== null ? (prev + 1) % gallery.length : null));
        } else if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) =>
            prev !== null ? (prev - 1 + gallery.length) % gallery.length : null
          );
        }
        return;
      }

      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, lightboxIndex, gallery.length]);

  if (!project) return null;

  const activeLightboxImage =
    lightboxIndex !== null && gallery[lightboxIndex] ? gallery[lightboxIndex] : null;

  return (
    <div
      id="project-detail-modal"
      className="fixed inset-0 z-50 overflow-y-auto bg-white/98 text-[#1a1a1a] flex flex-col"
    >
      {/* Modal Fixed Header (Nav Bar) */}
      <div className="sticky top-0 z-40 bg-white/90 border-b border-gray-200 px-4 sm:px-8 py-4 flex items-center justify-between backdrop-blur-md">
        <button
          id="modal-back-btn"
          onClick={onClose}
          className="flex items-center space-x-2 text-xs font-bold tracking-wider text-gray-600 hover:text-black transition-colors group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to All Work</span>
        </button>

        <div className="text-center">
          <h2 className="text-sm font-black text-gray-900 truncate max-w-xs">
            {project.title}
          </h2>
        </div>

        <div className="w-28 hidden sm:block" />
      </div>

      {/* Main Content Area */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        {/* Video Showcase Player (when project has a video) */}
        {hasVideo && (
          <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black border border-gray-200 shadow-xl mb-10 group">
            {project.fullVideoUrl?.includes('vimeo.com') ||
            project.hoverVideoUrl?.includes('vimeo.com') ? (
              <iframe
                title="vimeo-player"
                src={project.fullVideoUrl || project.hoverVideoUrl}
                className="w-full h-full border-0"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                allowFullScreen
              />
            ) : (
              <video
                key={project.fullVideoUrl || project.hoverVideoUrl}
                src={project.fullVideoUrl || project.hoverVideoUrl}
                poster={project.coverImage}
                controls
                autoPlay
                loop
                className="w-full h-full object-contain"
              />
            )}
          </div>
        )}

        {/* Title & Description Section */}
        <div className={`space-y-4 ${isGalleryOnly ? 'pb-8 mb-8 border-b border-gray-200' : 'pb-12'}`}>
          <div>
            {project.duration && (
              <div className="flex items-center space-x-3 mb-3">
                <span className="text-xs font-mono text-gray-500 font-bold">
                  Duration: {project.duration}
                </span>
              </div>
            )}

            <h1 className="text-3xl sm:text-5xl font-black text-[#1a1a1a] tracking-tight">
              {project.title}
            </h1>

            {project.subtitle && (
              <p className="text-base sm:text-lg text-gray-700 font-medium mt-2">
                {project.subtitle}
              </p>
            )}
          </div>

          {/* Description */}
          {project.description && (
            <div className="text-gray-700 text-base sm:text-lg leading-relaxed max-w-3xl">
              <p>{project.description}</p>
            </div>
          )}

          {/* Awards if available */}
          {project.awards && project.awards.length > 0 && (
            <div className="pt-4 space-y-2">
              <h4 className="text-xs font-bold text-gray-900 uppercase tracking-widest flex items-center gap-2">
                <Award className="w-4 h-4 text-black" /> RECOGNITION & FESTIVALS
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.awards.map((award, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-900 text-xs font-bold border border-gray-200"
                  >
                    🏆 {award}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Storyboard Frames Gallery (If Available) */}
          {project.storyboards && project.storyboards.length > 0 && (
            <div className="pt-8 border-t border-gray-200">
              <span className="text-xs font-bold text-black uppercase tracking-widest font-mono">
                PRE-PRODUCTION
              </span>
              <h3 className="text-2xl font-black text-gray-900 uppercase mb-6">
                STORYBOARD & KEYPOSE FRAMES
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {project.storyboards.map((sb) => (
                  <div
                    key={sb.id}
                    className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200 p-4 shadow-xs"
                  >
                    <div className="aspect-video w-full rounded-lg overflow-hidden bg-gray-200 mb-3">
                      <img
                        src={sb.imageUrl}
                        alt={sb.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="text-sm font-bold text-gray-900">{sb.title}</h4>
                    <p className="text-xs text-gray-500 mt-1">{sb.note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Image Gallery Showcase (e.g., Personal Work) */}
        {gallery.length > 0 && (
          <div className="pb-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-center">
              {gallery.map((img, index) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group relative block w-full rounded-xl overflow-hidden bg-neutral-100 border border-gray-200 hover:border-black shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer text-left"
                >
                  <img
                    src={encodeURI(img.src)}
                    alt={img.title || `${project.title} ${index + 1}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300 flex items-end justify-between p-4 opacity-0 group-hover:opacity-100">
                    {img.title ? (
                      <span className="text-xs font-bold text-white tracking-wide drop-shadow">
                        {img.title}
                      </span>
                    ) : (
                      <span />
                    )}
                    <span className="w-8 h-8 rounded-lg bg-white/90 text-black flex items-center justify-center shadow-md">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox for Gallery Images */}
      {activeLightboxImage && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close image preview"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-lg bg-white/10 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Counter */}
          <div className="absolute top-5 left-4 sm:top-7 sm:left-8 text-xs font-mono text-white/75">
            {lightboxIndex + 1} / {gallery.length}
          </div>

          {/* Previous Button */}
          {gallery.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex - 1 + gallery.length) % gallery.length);
              }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-white/10 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Active Image */}
          <div
            className="relative max-w-[90vw] max-h-[85vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={encodeURI(activeLightboxImage.src)}
              alt={activeLightboxImage.title || `${project.title} ${lightboxIndex + 1}`}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[80vh] w-auto h-auto object-contain rounded-lg shadow-2xl"
            />
            {activeLightboxImage.title && (
              <p className="mt-3 text-sm font-medium text-white/90 tracking-wide">
                {activeLightboxImage.title}
              </p>
            )}
          </div>

          {/* Next Button */}
          {gallery.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % gallery.length);
              }}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-white/10 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
