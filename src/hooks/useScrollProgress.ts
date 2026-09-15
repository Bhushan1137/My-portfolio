import { useState, useEffect, useCallback } from 'react';

export function useScrollProgress(sectionId?: string) {
  const [progress, setProgress] = useState(0);
  const [sectionProgress, setSectionProgress] = useState(0);

  const calculateProgress = useCallback(() => {
    const currentScrollY = window.scrollY;
    const totalScrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const globalProgress = totalScrollableHeight > 0 ? Math.min(currentScrollY / totalScrollableHeight, 1) : 0;
    setProgress(globalProgress);

    if (sectionId) {
      const sectionElement = document.getElementById(sectionId);
      if (sectionElement) {
        const boundingBox = sectionElement.getBoundingClientRect();
        const sectionTop = boundingBox.top + currentScrollY;
        const sectionHeight = sectionElement.offsetHeight;
        const viewportCenter = currentScrollY + window.innerHeight / 2;
        const sectionStart = sectionTop - window.innerHeight;
        const sectionEnd = sectionTop + sectionHeight;
        const scrollRange = sectionEnd - sectionStart;
        const calculatedProgress = scrollRange > 0 ? Math.min(Math.max((viewportCenter - sectionStart) / scrollRange, 0), 1) : 0;
        setSectionProgress(calculatedProgress);
      }
    }
  }, [sectionId]);

  useEffect(() => {
    calculateProgress();
    window.addEventListener('scroll', calculateProgress, { passive: true });
    window.addEventListener('resize', calculateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', calculateProgress);
      window.removeEventListener('resize', calculateProgress);
    };
  }, [calculateProgress]);

  return { progress, sectionProgress };
}
