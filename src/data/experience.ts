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
  { id: 'exp-gdg', year: 'SEP 2025 – PRESENT', role: 'Web Development Lead', organization: 'GDG on Campus · PESCE', location: 'Mandya, IN', summary: 'Leads campus web development after shaping GDG branding.' },
  { id: 'exp-ecell-iitb', year: 'JUL 2025 – MAR 2026', role: 'Design Intern & Campus Ambassador', organization: 'E-Cell, IIT Bombay', location: 'Remote / Mandya', summary: 'Shipped guidebook layouts, campaigns, and outreach logistics.' },
  { id: 'exp-ecell-pesce', year: 'JUL 2025 – PRESENT', role: 'Founder & Team Lead', organization: 'E-CELL PESCE', location: 'PESCE, Mandya', summary: 'Founded and leads the campus entrepreneurship cell.' },
  { id: 'exp-ieee-ascend', year: 'MAR 2025 – PRESENT', role: 'Assistant Designer & Tech Co-Lead', organization: 'IEEE PESCE & Ascend', location: 'Mandya & IISc', summary: 'Co-leads Graphics & Tech for Ascend and IEEE PESCE.' },
  { id: 'exp-education-ncc', year: '2019 – 2028', role: 'B.E. CSBS · NCC Cadet', organization: 'PESCE Mandya · National Cadet Corps', location: 'Mandya / Bellary', summary: 'CSBS student building backend/ML systems; NCC ‘A’ holder.' },
];
