export type SkillCategory = 'Development' | 'Design' | 'Tools';

export type SkillIconKey =
  | 'server'
  | 'database'
  | 'code'
  | 'workflow'
  | 'layers'
  | 'layout'
  | 'terminal'
  | 'container'
  | 'git';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  icon: SkillIconKey;
  proof: string;
  isPlaceholder?: boolean;
}

export const SKILLS: SkillItem[] = [
  // Development
  {
    name: 'TypeScript, Node.js & Hono',
    category: 'Development',
    icon: 'server',
    proof:
      'Engineered Threshold’s x402 capability gateway, SSE traces, and Algorand TestNet USDC settlement routes on @hono/node-server.',
  },
  {
    name: 'Python (FastAPI, Flask & PyTorch)',
    category: 'Development',
    icon: 'code',
    proof:
      'Built PriorityTask’s Flask capacity scheduler, Anvay’s FastAPI architecture, and PyTorch DSC-CNN traffic classification pipelines.',
  },
  {
    name: 'C++ & Data Structures / Algorithms',
    category: 'Development',
    icon: 'workflow',
    proof:
      'Solved 200+ DSA problems in C++ to build strong algorithmic intuition for backend scheduling, caching, and low-latency logic.',
  },
  {
    name: 'SQLite, PostgreSQL & Supabase',
    category: 'Development',
    icon: 'database',
    proof:
      'Authored relational schemas with foreign keys and vault tables (PriorityTask), Alembic migrations (Anvay), and Supabase IoT telemetry (Purair).',
  },
  // Design
  {
    name: 'System & Protocol Architecture',
    category: 'Design',
    icon: 'layers',
    proof:
      'Designed HTTP 402 agent-payment contracts (Threshold) and non-destructive revision-based DOCX validation flows (Anvay).',
  },
  {
    name: 'UI/UX & Visual Systems (Figma)',
    category: 'Design',
    icon: 'layout',
    proof:
      'Prototypes user flows in Figma before coding; shipped guidebooks and brand systems as Design Intern at E-Cell IIT Bombay and GDG.',
  },
  // Tools
  {
    name: 'Testing, Linting & Verification',
    category: 'Tools',
    icon: 'terminal',
    proof:
      'Writes deterministic test suites and verification scripts (verify_backlog.py in PriorityTask, fixture checks in Threshold, pytest & ruff).',
  },
  {
    name: 'Docker, Linux, Render & Vercel',
    category: 'Tools',
    icon: 'container',
    proof:
      'Containerizes and deploys live web services on Render (Threshold) and Vercel (Purair) with clean environment isolation.',
  },
  {
    name: 'Git, GitHub & XAI (LIME / SHAP)',
    category: 'Tools',
    icon: 'git',
    proof:
      'Coordinates collaborative hackathon branches and runs LIME/SHAP explainability & FLOPs benchmarks in Python.',
  },
];
