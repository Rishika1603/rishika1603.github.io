export type ExperienceEntry = {
  period: string;
  role: string;
  org: string;
  location: string;
  kind: string;
  summary: string;
  points: string[];
  collaboration?: string;
  stack: string[];
};

export const experienceEntries: ExperienceEntry[] = [
  {
    period: 'Apr 2025 — Present',
    role: 'AI Developer',
    org: 'Infomatics Services Pvt. Ltd.',
    location: 'Mumbai, India',
    kind: 'Full-time',
    summary:
      'Building AI-powered applications and backend services for compliance-focused enterprise products.',
    points: [
      'Design and build Python and FastAPI services with PostgreSQL schemas, REST endpoints and the business logic behind AI-assisted compliance workflows.',
      'Integrate LLM and document-intelligence capabilities into product flows, then wrap them with validation, approval and audit rules before anything reaches a user.',
      'Test and debug behaviour across API, data and interface boundaries, and write fixes for the edge cases surfaced in review.',
      'Work with the Docker and deployment team on containerised releases, environment configuration and production rollouts.',
    ],
    collaboration:
      'Application logic, API design and AI integration are mine. Container orchestration, deployment infrastructure and production releases are handled collaboratively with the Docker and deployment team.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'LLM integration', 'Azure AI', 'React', 'Docker'],
  },
  {
    period: '2024 — Present',
    role: 'Independent Engineering',
    org: 'Personal & open projects',
    location: 'Remote',
    kind: 'Self-directed',
    summary:
      'Designing and shipping end-to-end AI products to explore retrieval, agents and full-stack delivery.',
    points: [
      'Built AI Chef, a meal-planning application that grounds an LLM planner in a recipe catalogue and audits every draft with a rule-based validator.',
      'Built Fashion AI Gallery, a visual-similarity and RAG discovery platform with a React and TypeScript front end.',
      'Practised system design, evaluation and deployment by taking each project from schema and API through to the interface.',
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'LangChain', 'LangGraph', 'Pinecone', 'Docker'],
  },
];

export const education = {
  degree: 'BSc Information Technology',
  year: '2023',
  grade: '8.3 CGPA',
  school: 'University of Mumbai',
  note: 'Software engineering, database systems and web development fundamentals — the base I keep building on.',
};
