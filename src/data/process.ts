export interface ProcessChamber {
  step: string;
  chamberName: string;
  title: string;
  description: string;
  deliverable: string;
}

export const PROCESS_CHAMBERS: ProcessChamber[] = [
  { step: '01', chamberName: 'CHAMBER I · INTAKE', title: 'Understand the problem', description: 'Find the bottleneck and define constraints.', deliverable: 'Specs & constraints' },
  { step: '02', chamberName: 'CHAMBER II · BLUEPRINT', title: 'Design the architecture', description: 'Map flows, data models, and API contracts.', deliverable: 'Schema, contracts & flows' },
  { step: '03', chamberName: 'CHAMBER III · FORGE', title: 'Build and test', description: 'Build vertical slices with verification.', deliverable: 'Verified services' },
  { step: '04', chamberName: 'CHAMBER IV · DEPLOY', title: 'Refine and ship', description: 'Benchmark, document, and ship the result.', deliverable: 'Deployment & docs' },
];
