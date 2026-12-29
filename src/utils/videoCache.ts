import { PROJECTS_DATA } from '../data/projectsData';

const CACHE_STORAGE_KEY = 'portfolio_media_cache_v1';
const CACHE_TTL_MS = 1000 * 60 * 60 * 24; // 24 hours

interface MediaCacheRecord {
  version: number;
  warmedAt: number;
  urls: string[];
}

function getPrefetchableUrl(rawUrl: string): string {
  if (rawUrl.includes('player.vimeo.com')) {
    try {
      const parsed = new URL(rawUrl);
      parsed.searchParams.set('autoplay', '0');
      parsed.searchParams.set('muted', '1');
      return parsed.toString();
    } catch {
      return rawUrl;
    }
  }
  return rawUrl;
}

function injectPrefetchLink(href: string, asType?: 'video' | 'image' | 'document'): void {
  if (typeof document === 'undefined') return;
  const selector = `link[rel="prefetch"][href="${CSS.escape(href)}"]`;
  if (document.head.querySelector(selector)) return;

  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.href = href;
  if (asType) {
    link.as = asType;
  }
  document.head.appendChild(link);
}

/**
 * Tracks warmed media URLs in localStorage and issues low-priority
 * browser prefetch hints for project videos and cover images after the
 * Hero video has finished its initial load.
 */
export function warmProjectMediaCache(): void {
  if (typeof window === 'undefined') return;

  try {
    const existingRaw = window.localStorage.getItem(CACHE_STORAGE_KEY);
    if (existingRaw) {
      const existing: MediaCacheRecord = JSON.parse(existingRaw);
      const isFresh = Date.now() - existing.warmedAt < CACHE_TTL_MS;
      if (isFresh && Array.isArray(existing.urls)) {
        // Re-register lightweight prefetch hints from cached manifest
        existing.urls.forEach((url) => {
          const isVimeo = url.includes('vimeo.com');
          injectPrefetchLink(url, isVimeo ? 'document' : 'video');
        });
        return;
      }
    }
  } catch {
    // Ignore malformed localStorage entries and rebuild cache manifest
  }

  const urlsToWarm: string[] = [];

  for (const project of PROJECTS_DATA) {
    if (project.fullVideoUrl) {
      const safeUrl = getPrefetchableUrl(project.fullVideoUrl);
      urlsToWarm.push(safeUrl);
      const isVimeo = safeUrl.includes('vimeo.com');
      injectPrefetchLink(safeUrl, isVimeo ? 'document' : 'video');
    }
  }

  try {
    const record: MediaCacheRecord = {
      version: 1,
      warmedAt: Date.now(),
      urls: urlsToWarm,
    };
    window.localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}
