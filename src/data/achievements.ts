export interface AchievementItem {
  category: 'Certification' | 'Award' | 'Competition' | 'Technical' | 'Writing';
  title: string;
  issuerOrContext: string;
  year: string;
  detail?: string;
  isPlaceholder?: boolean;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    category: 'Competition',
    title: 'Anveshan 2025',
    issuerOrContext: 'Winner',
    year: '2025',
    detail: 'Won Anveshan 2025. The result is recorded as a competition win in 2025.',
  },
  {
    category: 'Award',
    title: 'Campus Tech Challenge · 1st',
    issuerOrContext: 'PESCE Technical Competitions',
    year: '2025–26',
    detail: 'Placed first in the Campus Tech Challenge. The award is recorded in the 2025–26 cycle.',
  },
  {
    category: 'Technical',
    title: 'Founded E-Cell PESCE',
    issuerOrContext: 'E-Cell IIT Bombay · IEEE IISc',
    year: '2025–26',
    detail: 'Founded and built the E-Cell PESCE campus entrepreneurship cell. Continues to lead the organization as team lead.',
  },
  {
    category: 'Certification',
    title: 'NCC ‘A’ Certificate',
    issuerOrContext: 'National Cadet Corps · Bellary',
    year: '2019–22',
    detail: 'Completed three years of NCC training. Earned the NCC ‘A’ Certificate.',
  },
];
