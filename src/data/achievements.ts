export interface AchievementItem {
  category: 'Certification' | 'Award' | 'Hackathon' | 'Technical' | 'Writing';
  title: string;
  issuerOrContext: string;
  year: string;
  detail: string;
  isPlaceholder?: boolean;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    category: 'Hackathon',
    title: 'Winner — Hacksprint 5.0 (IoT Domain)',
    issuerOrContext: 'National 24-Hour Hackathon · PESCE Mandya',
    year: '2025',
    detail:
      'Won the IoT track with Purair — an ESP32 + Supabase + ML poultry air quality monitoring and automated actuator system built in 24 hours.',
  },
  {
    category: 'Award',
    title: 'Winner — Campus Tech Challenge & 2nd in Relayathon',
    issuerOrContext: 'PESCE Campus Technical Competitions',
    year: '2025–26',
    detail:
      'Awarded 1st place in Campus Tech Challenge, 2nd place in Relayathon, and recognized at Innovista: Phase II ProjectXpo & VisualXpo.',
  },
  {
    category: 'Technical',
    title: 'Founded E-Cell PESCE & Agentic AI Summit',
    issuerOrContext: 'E-Cell IIT Bombay NEC · IEEE at IISc',
    year: '2025–26',
    detail:
      'Founded and scaled PESCE’s E-Cell to 20+ members, served as E-Cell IIT Bombay Design Intern, and attended the Agentic AI Summit at IISc (Dec 2025).',
  },
  {
    category: 'Certification',
    title: 'NCC ‘A’ Certificate & Completion Credentials',
    issuerOrContext: 'National Cadet Corps (Bellary) · Technical Programs',
    year: '2022–26',
    detail:
      'Completed 3 years of NCC leadership and operational discipline training alongside verified engineering certifications.',
  },
];
