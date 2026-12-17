import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState('');
  const idsKey = sectionIds.join(',');

  useEffect(() => {
    if (!idsKey) {
      setActiveId('');
      return;
    }

    const ids = idsKey.split(',');
    let rafId = null;

    const updateActiveSection = () => {
      rafId = null;
      const elements = ids
        .map((id) => document.getElementById(id))
        .filter(Boolean);

      if (elements.length === 0) return;

      const probeY = Math.max(180, Math.round(window.innerHeight * 0.28));

      // Clear active pill while user is at the top Hero section
      if (elements[0].getBoundingClientRect().top > window.innerHeight * 0.5) {
        setActiveId('');
        return;
      }

      // Ensure final section activates when scrolled to the bottom
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveId(elements[elements.length - 1].id);
        return;
      }

      let currentId = elements[0].id;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= probeY) {
          currentId = el.id;
        } else {
          break;
        }
      }

      setActiveId(currentId);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [idsKey]);

  return activeId;
}
