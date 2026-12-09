export interface ProcessChamber {
  step: string;
  chamberName: string;
  title: string;
  description: string;
  deliverable: string;
}

export const PROCESS_CHAMBERS: ProcessChamber[] = [
  {
    step: '01',
    chamberName: 'CHAMBER I · INTAKE',
    title: 'Understand the problem',
    description:
      'Pin down the real bottleneck first — whether it is machine-readable HTTP 402 payment discovery in Threshold or daily task overflow in PriorityTask.',
    deliverable: 'Explicit specs & constraints (PRD/TRD)',
  },
  {
    step: '02',
    chamberName: 'CHAMBER II · BLUEPRINT',
    title: 'Design the architecture',
    description:
      'Map user flows in Figma, normalize SQLite/PostgreSQL schemas, and lock typed API contracts before coupling implementation layers.',
    deliverable: 'Schema, API contracts & Figma flows',
  },
  {
    step: '03',
    chamberName: 'CHAMBER III · FORGE',
    title: 'Build and test',
    description:
      'Ship vertical backend-to-UI slices backed by verification scripts (verify_backlog.py, pytest, sandbox fixture tests) and lint checks.',
    deliverable: 'Verified services & automated checks',
  },
  {
    step: '04',
    chamberName: 'CHAMBER IV · DEPLOY',
    title: 'Refine and ship',
    description:
      'Benchmark latency/FLOPs, keep non-destructive revision safety (as in Anvay), document tradeoffs cleanly, and ship live demos.',
    deliverable: 'Live deployment & technical docs',
  },
];
