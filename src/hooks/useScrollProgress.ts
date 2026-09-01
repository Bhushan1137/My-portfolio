import { useState, useEffect, useCallback } from 'react';

/**
 * Returns the overall scroll progress of the page as a number from 0 to 1.
 * Optionally returns a per-section progress if a sectionId is provided.
 */
export function useScrollProgress(sectionId?: string) {
  const [progress, setProgress] = useState(0);
  const [sectionProgress, setSectionProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const globalProgress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
    setProgress(globalProgress);

    if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) {
        const rect = el.getBoundingClientRect();
        const sectionTop = rect.top + scrollTop;
        const sectionHeight = el.offsetHeight;
        const viewportCenter = scrollTop + window.innerHeight / 2;
        const sectionStart = sectionTop - window.innerHeight;
        const sectionEnd = sectionTop + sectionHeight;
        const range = sectionEnd - sectionStart;
        const p = range > 0 ? Math.min(Math.max((viewportCenter - sectionStart) / range, 0), 1) : 0;
        setSectionProgress(p);
      }
    }
  }, [sectionId]);

  useEffect(() => {
    handleScroll(); // Initial calculation
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [handleScroll]);

  return { progress, sectionProgress };
}
