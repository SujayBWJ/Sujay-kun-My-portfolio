export interface ExperienceMilestone {
  id: string;
  year: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  isPlaceholder?: boolean;
}

export const EXPERIENCE_MILESTONES: ExperienceMilestone[] = [
  {
    id: 'exp-gdg',
    year: 'SEP 2025 – PRESENT',
    role: 'Web Development Lead (Prev. Graphic Designer)',
    organization: 'GDG on Campus · PESCE',
    location: 'Mandya, IN',
    summary:
      'Leading campus web development initiatives since Nov 2026 after 15 months shaping GDG branding, typography, and visual assets.',
  },
  {
    id: 'exp-ecell-iitb',
    year: 'JUL 2025 – MAR 2026',
    role: 'Design Intern & Campus Ambassador',
    organization: 'E-Cell, IIT Bombay',
    location: 'Remote / Mandya',
    summary:
      'Produced guidebook layouts and visual carousels for E-Cell IIT Bombay under strict deadlines; led #ECellInEveryCollege outreach and Eureka! pitch logistics.',
  },
  {
    id: 'exp-ecell-pesce',
    year: 'JUL 2025 – PRESENT',
    role: 'Founder & Team Lead',
    organization: 'E-CELL PESCE',
    location: 'PESCE, Mandya',
    summary:
      'Founded and scaled PESCE’s Entrepreneurship Cell from 0 to 20+ active members across PR, Design, Tech, and Logistics under NEC 2025 with IIT Bombay.',
  },
  {
    id: 'exp-ieee-ascend',
    year: 'MAR 2025 – PRESENT',
    role: 'Assistant Designer & Tech Co-Lead',
    organization: 'IEEE PESCE & Ascend',
    location: 'Mandya & IISc',
    summary:
      'Co-leading Ascend’s Graphics & Tech team, contributing design at IEEE PESCE, and attending the Agentic AI Summit & IEEE Day at IISc (Dec 2025).',
  },
  {
    id: 'exp-education-ncc',
    year: '2019 – 2028',
    role: 'B.E. Computer Science & Business Systems (Prev. NCC Cadet)',
    organization: 'PESCE Mandya · National Cadet Corps',
    location: 'Mandya / Bellary',
    summary:
      'Pursuing B.E. CSBS (2024–2028) building backend/ML systems; previously completed 3 years of NCC training earning the NCC ‘A’ Certificate.',
  },
];
