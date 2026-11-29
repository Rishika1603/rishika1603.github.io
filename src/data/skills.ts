export type SkillGroup = {
  id: string;
  label: string;
  code: string;
  note: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    label: 'Backend Engineering',
    code: '01',
    note: 'Typed APIs and service layers that stay predictable under real traffic.',
    items: ['Python', 'FastAPI', 'REST APIs', 'SQLAlchemy'],
  },
  {
    id: 'ai',
    label: 'AI & Generative AI',
    code: '02',
    note: 'LLM systems with retrieval, structure and validation around the model.',
    items: [
      'LLM Integration',
      'Retrieval-Augmented Generation',
      'LangChain',
      'LangGraph',
      'Embeddings',
      'Vector Search',
      'AI Agents',
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend Engineering',
    code: '03',
    note: 'Interfaces built to explain complex systems without hiding them.',
    items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Vite'],
  },
  {
    id: 'data',
    label: 'Database & Data',
    code: '04',
    note: 'Schemas and storage choices that make correct behaviour the default.',
    items: ['PostgreSQL', 'MongoDB', 'SQLite', 'Pinecone'],
  },
  {
    id: 'cloud',
    label: 'Cloud & Deployment',
    code: '05',
    note: 'Shipping and running services with reproducible environments.',
    items: ['Docker', 'Linux / Ubuntu', 'CI/CD', 'Azure', 'AWS', 'GCP'],
  },
];
