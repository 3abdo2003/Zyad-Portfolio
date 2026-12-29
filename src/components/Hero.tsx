import React, { useEffect, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import { DESIGNER_INFO } from '../data/projectsData';

interface HeroProps {
  onScrollToWork?: () => void;
  onVideoReady?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onVideoReady }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const hasNotifiedRef = useRef(false);

  const notifyReady = useCallback(() => {
    if (!hasNotifiedRef.current) {
      hasNotifiedRef.current = true;
      onVideoReady?.();
    }
  }, [onVideoReady]);

  const subscribeToVimeoEvents = useCallback(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      win.postMessage(
        JSON.stringify({ method: 'addEventListener', value: 'timeupdate' }),
        '*'
      );
      win.postMessage(
        JSON.stringify({ method: 'addEventListener', value: 'playProgress' }),
        '*'
      );
      win.postMessage(
        JSON.stringify({ method: 'addEventListener', value: 'play' }),
        '*'
      );
    } catch {
      // Ignore cross-origin postMessage errors before iframe is ready
    }
  }, []);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (!event.origin.includes('vimeo.com')) return;

      let payload: { event?: string; data?: { seconds?: number } } | null = null;
      try {
        payload = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
      } catch {
        return;
      }

      if (!payload) return;

      if (payload.event === 'ready') {
        subscribeToVimeoEvents();
      } else if (
        (payload.event === 'timeupdate' || payload.event === 'playProgress') &&
        typeof payload.data?.seconds === 'number' &&
        payload.data.seconds >= 0.1
      ) {
        notifyReady();
      }
    };

    window.addEventListener('message', handleMessage);

    const pollInterval = window.setInterval(() => {
      if (hasNotifiedRef.current) {
        window.clearInterval(pollInterval);
        return;
      }
      subscribeToVimeoEvents();
    }, 250);

    // Safety fallback so the page never remains stuck in loading state if Vimeo is blocked
    const fallbackTimer = window.setTimeout(() => {
      notifyReady();
    }, 5000);

    return () => {
      window.removeEventListener('message', handleMessage);
      window.clearInterval(pollInterval);
      window.clearTimeout(fallbackTimer);
    };
  }, [notifyReady, subscribeToVimeoEvents]);

  return (
    <section
      id="hero-section"
      className="relative h-[100dvh] w-full flex flex-col justify-center items-center overflow-hidden pt-16 sm:pt-20 pb-3 sm:pb-5 px-3 sm:px-6 lg:px-8 max-w-[1600px] mx-auto box-border"
    >
      {/* Hero Outer Card with Clean Dark Canvas & Aura */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full h-full flex-1 rounded-2xl overflow-hidden flex flex-col items-center justify-end bg-[#0a0a0a] text-white shadow-2xl"
      >
        {/* Animated Monochrome Glow Aura */}
        <div className="absolute inset-0 opacity-25 pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.2, 0.35, 0.2]
            }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[-50%] left-[-20%] w-[140%] h-[200%] bg-gradient-to-br from-neutral-600 via-neutral-800 to-black blur-3xl"
          />
        </div>

        {/* Background Vimeo Video Loop */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none z-0">
          <iframe
            ref={iframeRef}
            onLoad={subscribeToVimeoEvents}
            title="vimeo-player"
            src="https://player.vimeo.com/video/1232818961?h=b21077cd62&autoplay=1&loop=1&autopause=0&muted=1&background=1&playsinline=1&api=1"
            className="absolute top-1/2 left-1/2 w-[177.78vh] min-w-full min-h-full h-[56.25vw] -translate-x-1/2 -translate-y-1/2 pointer-events-none scale-110 filter brightness-[0.6] contrast-[1.05] border-0"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            allowFullScreen
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/85 via-[#0a0a0a]/15 to-[#0a0a0a]/35" />
        </div>

        {/* Main Hero Content Area - Centered in the middle of the hero section */}
        <div className="relative z-10 w-full max-w-6xl mx-auto flex items-center justify-center flex-1 my-auto pointer-events-none px-4 sm:px-8">
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-white text-center drop-shadow-[0_12px_24px_rgba(0,0,0,0.8)] select-none leading-none tracking-wider sue-ellen-francisco-regular"
            style={{
              fontFamily: '"Sue Ellen Francisco", cursive',
              fontSize: 'clamp(2.5rem, 6vw, 6.5rem)',
              fontWeight: 600,
              fontStyle: 'normal'
            }}
          >
            {DESIGNER_INFO.name}
          </motion.h1>
        </div>
      </motion.div>
    </section>
  );
};
