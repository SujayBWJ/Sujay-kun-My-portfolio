export type SkillCategory = 'Development' | 'Design' | 'Tools';
export type SkillIconKey = 'server' | 'database' | 'code' | 'workflow' | 'layers' | 'layout' | 'terminal' | 'container' | 'git';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  icon: SkillIconKey;
  proof: string;
  isPlaceholder?: boolean;
}

export const SKILLS: SkillItem[] = [
  { name: 'TypeScript, Node.js & Hono', category: 'Development', icon: 'server', proof: 'Threshold x402 gateway, SSE traces, and Algorand settlement.' },
  { name: 'Python (FastAPI, Flask & PyTorch)', category: 'Development', icon: 'code', proof: 'FastAPI, Flask, and PyTorch systems.' },
  { name: 'C++ & Data Structures / Algorithms', category: 'Development', icon: 'workflow', proof: '200+ solved problems focused on backend logic.' },
  { name: 'SQLite, PostgreSQL & Supabase', category: 'Development', icon: 'database', proof: 'Relational schemas, migrations, and telemetry.' },
  { name: 'System & Protocol Architecture', category: 'Design', icon: 'layers', proof: 'HTTP 402 payment contracts and safe validation flows.' },
  { name: 'UI/UX & Visual Systems (Figma)', category: 'Design', icon: 'layout', proof: 'Figma flows, guidebooks, and campus brand systems.' },
  { name: 'Testing, Linting & Verification', category: 'Tools', icon: 'terminal', proof: 'Deterministic tests, fixture checks, pytest, and Ruff.' },
  { name: 'Docker, Linux, Render & Vercel', category: 'Tools', icon: 'container', proof: 'Containerized deployments on Render and Vercel.' },
  { name: 'Git, GitHub & XAI (LIME / SHAP)', category: 'Tools', icon: 'git', proof: 'Git workflows plus explainability benchmarks.' },
];
