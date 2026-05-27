import { useEffect, useState } from 'react';
import type { DashboardSectionId } from '../types/dashboardRegistros.types';

const SCROLL_OFFSET = 150;

export function useScrollSpy(sectionIds: DashboardSectionId[]): DashboardSectionId {
  const [activeId, setActiveId] = useState<DashboardSectionId>(sectionIds[0]);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const onScroll = () => {
      const scrollY = window.scrollY;

      for (const section of sections) {
        const top = section.offsetTop - SCROLL_OFFSET;
        const bottom = top + section.offsetHeight;

        if (scrollY > top && scrollY <= bottom) {
          setActiveId(section.id as DashboardSectionId);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, [sectionIds]);

  return activeId;
}
