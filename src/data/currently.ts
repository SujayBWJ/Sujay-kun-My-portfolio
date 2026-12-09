export interface CurrentlyItem {
  lane: 'Learning' | 'Building' | 'Reading';
  title: string;
  detail: string;
  statusTag: string;
  isPlaceholder?: boolean;
}

export const CURRENTLY_ITEMS: CurrentlyItem[] = [
  {
    lane: 'Learning',
    title: 'System Design & C++ DSA (200+ Solved)',
    detail:
      'Deepening algorithmic problem-solving in C++ alongside backend reliability, database indexing, and distributed system design patterns.',
    statusTag: 'DAILY PRACTICE',
  },
  {
    lane: 'Building',
    title: 'Agentic Gateways & Full-Stack Products',
    detail:
      'Iterating on x402 payment infrastructure (Threshold), campus tooling (Anvay), and leading Web Dev initiatives at GDG on Campus PESCE.',
    statusTag: 'SHIPPING',
  },
  {
    lane: 'Reading',
    title: 'Explainable ML & Agent Architectures',
    detail:
      'Exploring cross-dataset robustness in lightweight PyTorch networks and practical autonomous agent workflows.',
    statusTag: 'EXPLORING',
  },
];
