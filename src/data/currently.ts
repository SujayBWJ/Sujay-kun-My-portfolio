export interface CurrentlyItem {
  lane: 'Learning' | 'Building' | 'Reading';
  title: string;
  detail: string;
  statusTag: string;
  isPlaceholder?: boolean;
}

export const CURRENTLY_ITEMS: CurrentlyItem[] = [
  { lane: 'Learning', title: 'System Design & C++ DSA', detail: 'C++ problem solving alongside backend reliability.', statusTag: 'DAILY PRACTICE' },
  { lane: 'Building', title: 'Agentic Gateways & Products', detail: 'Shipping Threshold, Anvay, and campus web initiatives.', statusTag: 'SHIPPING' },
  { lane: 'Reading', title: 'Explainable ML & Agents', detail: 'Exploring robust PyTorch models and agent workflows.', statusTag: 'EXPLORING' },
];
