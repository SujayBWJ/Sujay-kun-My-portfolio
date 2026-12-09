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
    title: 'Threshold — x402 AI API Marketplace',
    description:
      'Agent-oriented capability gateway and programmatic USDC micropayment marketplace running on Algorand TestNet.',
    problem:
      'Autonomous agents lack a standard way to discover paid API capabilities, negotiate price terms, and settle per-request execution without manual keys.',
    contribution:
      'Built the Hono TypeScript gateway, x402 payment middleware, catalog discovery endpoints, and live SSE incident-resolution workspace.',
    highlight:
      'HTTP 402 payment challenge → @x402/avm USDC TestNet settlement → Gemini diff patch generation & temporary sandbox test verification.',
    technologies: ['TypeScript', 'Hono', 'x402', 'Algorand TestNet', 'Gemini API'],
    githubUrl: 'https://github.com/SujayBWJ/Threshold',
    liveUrl: 'https://threshold-rxh4.onrender.com/',
  },
  {
    number: '02',
    title: 'Anvay — Campus Study & Report Platform',
    description:
      'Unified campus platform for previous-year question papers, DOCX project-report rule checking, and guide feedback tracking.',
    problem:
      'Students repeat identical report-formatting mistakes while guides lack structured visibility into revision readiness and resolved comments.',
    contribution:
      'Architected the product specs, FastAPI + Alembic backend structure, and React/TypeScript frontend with deterministic offline mock adapter.',
    highlight:
      'Non-destructive DOCX validation against versioned department rules (R01–R10) that outputs separate fixed revisions without touching originals.',
    technologies: ['Python', 'FastAPI', 'TypeScript', 'React', 'SQLite'],
    githubUrl: 'https://github.com/SujayBWJ/Anvay',
  },
  {
    number: '03',
    title: 'DSC-NTC — Explainable Traffic Classifier',
    description:
      'Official PyTorch implementation evaluating lightweight Depth-wise Separable Convolution CNNs for network traffic under dataset shift.',
    problem:
      'Encrypted traffic breaks port/DPI inspection, while heavy deep models fail on edge devices or lose accuracy when traffic distributions shift.',
    contribution:
      'Implemented the DSC-CNN & baseline CNN pipelines, cross-dataset preprocessing, FLOPs/CPU latency benchmarks, and XAI evaluation scripts.',
    highlight:
      'Compares within-dataset vs. cross-dataset accuracy alongside LIME & SHAP feature stability and SHAP-guided feature reduction.',
    technologies: ['Python', 'PyTorch', 'Scikit-learn', 'LIME / SHAP', 'Pandas'],
    githubUrl: 'https://github.com/SujayBWJ/dsc-ntc-dataset-shift',
  },
  {
    number: '04',
    title: 'PriorityTask — Capacity & Backlog Engine',
    description:
      'Full-stack task manager with daily hour capacity enforcement, automatic lower-priority vaulting, and backlog recalculation.',
    problem:
      'Standard to-do lists let daily plans overflow unrealistically instead of dynamically rebalancing missed and low-priority work.',
    contribution:
      'Engineered the Flask backend, raw SQLite relational schema (users, tasks, vault), hashed-password sessions, and verification test scripts.',
    highlight:
      'Deterministic capacity scheduler that drops excess low-priority items into a vault and recalculates missed backlogs on state change.',
    technologies: ['Python', 'Flask', 'SQLite', 'JavaScript', 'HTML/CSS'],
    githubUrl: 'https://github.com/SujayBWJ/PriorityTask',
  },
  {
    number: '05',
    title: 'Purair — Smart Poultry Air Quality IoT',
    description:
      'Winner of Hacksprint 5.0 (IoT Domain): real-time NH₃, CO₂, temperature, and humidity monitoring with automated fan & misting actuation.',
    problem:
      'Poor air quality in poultry farms silently harms bird health and egg yield while manual monitoring requires constant labor.',
    contribution:
      'Collaborated on the 24-hour national hackathon build integrating ESP32 sensor telemetry, Supabase data pipelines, and live monitoring UI.',
    highlight:
      'Threshold-driven automated actuator response paired with real-time Supabase persistence and mobile alerting.',
    technologies: ['TypeScript', 'Supabase', 'ESP32 / C++', 'React', 'IoT Sensors'],
    githubUrl: 'https://github.com/SujayBWJ/Purair',
    liveUrl: 'https://clucking-tech-farm.vercel.app',
  },
];
