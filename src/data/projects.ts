export interface ProjectItem {
  number: string;
  title: string;
  description: string;
  problem: string;
  contribution: string;
  highlight: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  isPlaceholder?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    title: 'ANVAY',
    description:
      'Campus platform for previous-year questions, project-report checks, and guide feedback tracking.',
    problem:
      'Students repeat report-formatting mistakes while guides need a clear view of revision readiness.',
    contribution:
      'FastAPI and React/TypeScript product structure with Alembic-backed data models and an offline mock adapter.',
    highlight:
      'Non-destructive DOCX validation against versioned department rules, producing fixed revisions without touching originals.',
    technologies: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLite'],
    githubUrl: 'https://github.com/SujayBWJ/Anvay',
  },
  {
    number: '02',
    title: 'THRESHOLD',
    description:
      'Agent-oriented API marketplace with programmatic USDC micropayments on Algorand TestNet.',
    problem:
      'Agents need a standard way to discover paid capabilities and settle per-request execution.',
    contribution:
      'Hono gateway, x402 middleware, catalog endpoints, and an SSE incident-resolution workspace.',
    highlight:
      'HTTP 402 challenge → @x402/avm USDC TestNet settlement → Gemini patch generation and sandbox verification.',
    technologies: ['TypeScript', 'Hono', 'x402', 'Algorand', 'Gemini API'],
    githubUrl: 'https://github.com/SujayBWJ/Threshold',
    liveUrl: 'https://threshold-rxh4.onrender.com/',
  },
  {
    number: '03',
    title: 'PRAHARI',
    description:
      'Python backend repository for the Prahari project, currently maintained as a fork of the upstream implementation.',
    problem:
      'The repository currently exposes the backend code as its primary implementation surface.',
    contribution:
      'Kept the project card focused on the verified repository contents rather than adding unsupported claims.',
    highlight:
      'The public repository is Python-only and has no verified deployment attached.',
    technologies: ['Python'],
    githubUrl: 'https://github.com/SujayBWJ/Prahari',
  },
  {
    number: '04',
    title: 'INSENIO',
    description:
      'Selected build reserved for the Insenio repository and its verified implementation details.',
    problem:
      'Repository details were not available in the connected public GitHub repositories during this pass.',
    contribution:
      'The card is intentionally kept factual until the canonical repository URL and README are supplied.',
    highlight:
      'No unsupported technology or deployment is shown while the source remains unverified.',
    technologies: ['Repository details pending'],
    githubUrl: 'https://github.com/SujayBWJ/Insenio',
  },
];
