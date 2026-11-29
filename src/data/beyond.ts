export type Interest = {
  id: string;
  title: string;
  note: string;
  icon: 'sparkles' | 'layers' | 'bot' | 'package' | 'brain' | 'orbit';
};

export const interests: Interest[] = [
  {
    id: 'genai',
    title: 'Generative AI',
    note: 'How models reason, retrieve and fail — and how to design around that.',
    icon: 'sparkles',
  },
  {
    id: 'system-design',
    title: 'System Design',
    note: 'Boundaries, data flow and the decisions that keep systems honest.',
    icon: 'layers',
  },
  {
    id: 'agents',
    title: 'AI Agents & Automation',
    note: 'Tool-using workflows where autonomy is earned, not assumed.',
    icon: 'bot',
  },
  {
    id: 'product',
    title: 'Product Building',
    note: 'Turning an ambiguous need into something people can actually use.',
    icon: 'package',
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    note: 'Embeddings, retrieval quality and the craft of useful models.',
    icon: 'brain',
  },
  {
    id: 'space',
    title: 'Space Technology & ISRO',
    note: 'A long-standing fascination with missions, systems and orbit.',
    icon: 'orbit',
  },
];
