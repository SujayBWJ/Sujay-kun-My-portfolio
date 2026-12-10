export interface AchievementItem {
  category: 'Certification' | 'Award' | 'Competition' | 'Technical' | 'Writing';
  title: string;
  issuerOrContext: string;
  year: string;
  detail?: string;
  isPlaceholder?: boolean;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  { category: 'Competition', title: 'Anveshan 2025', issuerOrContext: 'Winner', year: '2025' },
  { category: 'Award', title: 'Campus Tech Challenge · 1st', issuerOrContext: 'PESCE Technical Competitions', year: '2025–26', detail: 'Also placed 2nd in Relayathon.' },
  { category: 'Technical', title: 'Founded E-Cell PESCE', issuerOrContext: 'E-Cell IIT Bombay · IEEE IISc', year: '2025–26', detail: 'Built and led the campus entrepreneurship cell.' },
  { category: 'Certification', title: 'NCC ‘A’ Certificate', issuerOrContext: 'National Cadet Corps · Bellary', year: '2022–26', detail: 'Completed three years of NCC training.' },
];
