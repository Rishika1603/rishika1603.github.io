export type ArchitectureLayer = {
  title: string;
  nodes: string[];
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  status: string;
  summary: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: ArchitectureLayer[];
  tech: { name: string; reason: string }[];
  contribution: string[];
  challenges: { title: string; detail: string }[];
  decisions: { title: string; detail: string }[];
  outcomes: string[];
  learnings: string[];
  stack: string[];
  links: ProjectLink[];
  visual: 'chef' | 'fashion' | 'compluse' | 'nism';
  image?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    id: 'ai-chef',
    index: '01',
    title: 'AI Chef',
    subtitle: 'Intelligent meal planning',
    category: 'AI & Automation',
    year: '2025',
    status: 'Live project',
    summary:
      'An intelligent meal-planning application with AI-powered recipe suggestions, pantry tracking and order validation.',
    overview:
      'AI Chef turns a set of dietary preferences into a validated weekly plan and a matching grocery order. It pairs an LLM planner with a deterministic rule layer so the suggestions stay useful, grounded and safe to act on.',
    problem:
      'Meal planning is repetitive and diet rules are easy to break. Pantry stock is rarely in sync with what is actually cooked, and a plan can sound plausible while quietly violating a restriction or ordering ingredients you already have.',
    solution:
      'A FastAPI service grounds the planner in a recipe catalogue, then runs every draft through a rule-based validator that checks dietary constraints, pantry availability and order totals. Failed drafts are sent back for correction before the user ever sees them.',
    architecture: [
      { title: 'Interface', nodes: ['React client', 'Plan review'] },
      { title: 'API', nodes: ['FastAPI', 'Plan orchestrator'] },
      { title: 'Intelligence', nodes: ['LLM planner', 'Recipe grounding', 'Plan validator'] },
      { title: 'Data', nodes: ['PostgreSQL', 'Pantry & recipes'] },
      { title: 'Runtime', nodes: ['Docker'] },
    ],
    tech: [
      { name: 'FastAPI', reason: 'Typed endpoints and async orchestration between planner and validator.' },
      { name: 'PostgreSQL', reason: 'One source of truth for recipes, pantry stock and generated plans.' },
      { name: 'SQLAlchemy', reason: 'Explicit schema for constraints that must survive a refactor.' },
      { name: 'LLM Integration', reason: 'Drafts varied, preference-aware plans the rules alone could not author.' },
      { name: 'Docker', reason: 'A reproducible environment for local development and deployment.' },
    ],
    contribution: [
      'Designed the plan schema and the API contract between the client and the planner.',
      'Built the rule-based validator and the corrective re-plan loop around the LLM.',
      'Implemented pantry tracking and grocery-order generation from an approved plan.',
      'Containerised the service and documented the local run and deploy flow.',
    ],
    challenges: [
      {
        title: 'Plausible but invalid plans',
        detail:
          'The model would occasionally suggest a meal that broke a dietary rule or reused an unavailable ingredient. The validator became a hard gate, and rejected drafts are re-planned with the failure reason attached.',
      },
      {
        title: 'Pantry drift',
        detail:
          'Availability had to reflect what the user actually has. Pantry state lives in Postgres and every plan is checked against it at validation time rather than trusted from the prompt.',
      },
    ],
    decisions: [
      {
        title: 'Deterministic validation around the model',
        detail:
          'The LLM drafts; rules decide. Keeping the checker separate means the planner can be swapped without weakening correctness.',
      },
      {
        title: 'Grounding before generation',
        detail:
          'Recipes are retrieved from the catalogue first, so the model composes from known data instead of inventing dishes.',
      },
    ],
    outcomes: [
      'Plans are validated before they are shown, not after the user notices a problem.',
      'Grocery orders are generated from pantry-aware, approved plans.',
      'The planner is replaceable while the validation contract stays stable.',
    ],
    learnings: [
      'LLMs are excellent at drafting and poor at guaranteeing constraints. Put a verifier between the model and the person.',
    ],
    stack: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'LLM Integration', 'Docker'],
    links: [
      { label: 'Code', href: 'https://github.com/Rishika1603/ai-chef' },
      { label: 'Live', href: 'https://ai-chef-kzl3.onrender.com' },
    ],
    visual: 'chef',
  },
  {
    id: 'fashion-ai',
    index: '02',
    title: 'Fashion AI Gallery',
    subtitle: 'Visual fashion discovery',
    category: 'AI & Retrieval',
    year: '2025',
    status: 'Live project',
    summary:
      'An AI-powered fashion discovery platform with visual similarity search, virtual try-on and a conversational RAG assistant.',
    overview:
      'Fashion AI Gallery lets people search by image and by vague intent, then talk to the catalogue. It combines multimodal embeddings, vector retrieval and a grounded assistant so discovery feels closer to browsing with a stylist than querying a database.',
    problem:
      'Keyword search misses relevant products, especially for image-led queries and the kind of fuzzy language people actually use when they describe what they want to wear.',
    solution:
      'FashionCLIP embeddings are indexed in Pinecone with metadata pre-filtering, a reranker refines the retrieved set, and a Gemini RAG assistant answers questions using retrieved product context. Virtual try-on closes the gap between seeing an item and imagining it worn.',
    architecture: [
      { title: 'Interface', nodes: ['React + TypeScript', 'Gallery & try-on'] },
      { title: 'API', nodes: ['FastAPI'] },
      { title: 'Retrieval', nodes: ['FashionCLIP embeddings', 'Pinecone search', 'Reranker'] },
      { title: 'Assistant', nodes: ['Gemini RAG', 'Product context'] },
      { title: 'Runtime', nodes: ['Docker'] },
    ],
    tech: [
      { name: 'React + TypeScript', reason: 'A fast, typed interface for gallery, search and try-on states.' },
      { name: 'FastAPI', reason: 'Clean boundary between the UI and the retrieval pipeline.' },
      { name: 'FashionCLIP', reason: 'Multimodal embeddings aligned to fashion imagery and language.' },
      { name: 'Pinecone', reason: 'Approximate vector search with metadata filters for category and attributes.' },
      { name: 'Gemini', reason: 'Grounded conversational answers built from retrieved catalogue context.' },
    ],
    contribution: [
      'Built the React and TypeScript front end for visual search, results and the assistant.',
      'Implemented the FastAPI retrieval pipeline and metadata-filtered vector queries.',
      'Added a reranking step to improve the ordering of visually similar results.',
      'Wired the RAG assistant to retrieved product context so answers stay tied to the catalogue.',
    ],
    challenges: [
      {
        title: 'Similarity is not relevance',
        detail:
          'Nearest neighbours were often visually close but wrong for the query intent. Metadata pre-filters and a reranker narrowed results before they reached the interface.',
      },
      {
        title: 'Keeping answers grounded',
        detail:
          'The assistant had to reference real products. Retrieved context is passed into the prompt and the response is constrained to what was retrieved.',
      },
    ],
    decisions: [
      {
        title: 'Retrieve, then refine',
        detail:
          'Vector search casts a wide net; reranking restores intent. Treating them as separate stages made each easier to evaluate.',
      },
      {
        title: 'Assistant over catalogue, not the internet',
        detail:
          'RAG is scoped to product data so the conversation stays useful and verifiable.',
      },
    ],
    outcomes: [
      'Image and natural-language discovery share one retrieval pipeline.',
      'The assistant answers from retrieved catalogue context rather than open-ended generation.',
      'Try-on and search live in a single, coherent browsing experience.',
    ],
    learnings: [
      'Retrieval quality is a product decision, not just a model setting — the reranker changed the experience more than swapping embeddings would have.',
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'FashionCLIP', 'Pinecone', 'Gemini'],
    links: [
      { label: 'Code', href: 'https://github.com/Rishika1603/AI-fashion-gallery' },
      { label: 'Live', href: 'https://ai-fashion-gallery.onrender.com' },
    ],
    visual: 'fashion',
    image: '/ai-fashion-gallery.png',
  },
  {
    id: 'compluse',
    index: '03',
    title: 'Compluse',
    subtitle: 'Regulatory compliance operations',
    category: 'Compliance systems',
    year: '2025',
    status: 'In production',
    summary:
      'A regulatory compliance platform for SEBI compliance calendar tracking, dynamic workflows, automated notifications and dashboard integration.',
    overview:
      'Compluse gives compliance teams one place to track regulatory obligations, run the workflows that follow from them, and prove what happened. It replaces scattered spreadsheets with a calendar-backed system that notifies the right people at the right time.',
    problem:
      'Deadlines were tracked across spreadsheets and inboxes. Ownership was unclear, reminders depended on memory, and there was no reliable audit trail when a regulator or auditor asked what happened.',
    solution:
      'A PostgreSQL-backed calendar engine stores obligations and their schedules. Dynamic workflows attach the right steps to each obligation, a notification scheduler handles reminders and escalation, and the React dashboard surfaces upcoming work with an audit log behind every change.',
    architecture: [
      { title: 'Interface', nodes: ['React dashboard', 'Calendar view'] },
      { title: 'API', nodes: ['Python services'] },
      { title: 'Workflows', nodes: ['Deadline engine', 'Notification scheduler', 'Escalation rules'] },
      { title: 'Data', nodes: ['PostgreSQL', 'Audit log'] },
      { title: 'Delivery', nodes: ['Docker', 'CI/CD'] },
    ],
    tech: [
      { name: 'Python', reason: 'Business rules and scheduling logic kept explicit and testable.' },
      { name: 'React', reason: 'A dashboard that makes deadlines and ownership legible at a glance.' },
      { name: 'PostgreSQL', reason: 'Relational integrity for obligations, schedules and audit history.' },
      { name: 'Docker', reason: 'Consistent environments across development and deployment.' },
      { name: 'CI/CD', reason: 'Repeatable releases for a system that cannot afford silent regressions.' },
    ],
    contribution: [
      'Built backend services for calendar tracking, workflow state and notification scheduling.',
      'Designed the data model for obligations, ownership and an immutable audit history.',
      'Integrated the dashboard with the API so deadlines, status and escalations stay in sync.',
      'Worked within the deployment pipeline to ship changes safely.',
    ],
    challenges: [
      {
        title: 'Correctness under deadlines',
        detail:
          'A missed notification is a real compliance failure. Scheduling logic was kept deterministic and covered with checks rather than relying on best-effort delivery.',
      },
      {
        title: 'Audit by default',
        detail:
          'Every meaningful state change needed a record. Audit writes live with the workflow rather than in a separate afterthought.',
      },
    ],
    decisions: [
      {
        title: 'Calendar as the source of truth',
        detail:
          'Obligations and schedules are modelled explicitly, so reminders and dashboards derive from one model instead of duplicating dates.',
      },
      {
        title: 'Workflow state over ad-hoc tasks',
        detail:
          'Dynamic workflows make ownership and escalation visible and auditable, not buried in chat.',
      },
    ],
    outcomes: [
      'Deadlines, ownership and escalation live in one auditable system.',
      'Notifications follow from the calendar model rather than manual follow-up.',
      'The dashboard gives the team a shared view of what is due and what happened.',
    ],
    learnings: [
      'In compliance software, the audit trail is part of the feature, not a log file added at the end.',
    ],
    stack: ['Python', 'React', 'PostgreSQL', 'Docker', 'CI/CD'],
    links: [],
    visual: 'compluse',
    note: 'Enterprise build — source and deployment details are not public.',
  },
  {
    id: 'nism-ai',
    index: '04',
    title: 'NISM AI Certificate Processing',
    subtitle: 'Document intelligence pipeline',
    category: 'AI & Document Processing',
    year: '2024',
    status: 'Internal build',
    summary:
      'An AI-powered certificate processing application using FastAPI and Azure AI for document extraction and validation.',
    overview:
      'NISM AI turns certificate documents into validated, structured records. It removes manual data entry from the intake path and puts schema checks between the extracted fields and the database.',
    problem:
      'Certificate intake was manual: someone opened each document, retyped the fields and hoped the record was consistent. It was slow, error-prone and hard to audit.',
    solution:
      'FastAPI handles uploads and orchestration, Azure AI Document Intelligence extracts fields, and a validation layer maps and checks them against a schema before persistence in PostgreSQL. Exceptions are flagged rather than silently accepted.',
    architecture: [
      { title: 'Intake', nodes: ['FastAPI endpoints', 'Upload handling'] },
      { title: 'Extraction', nodes: ['Azure AI Document Intelligence', 'Field mapping'] },
      { title: 'Validation', nodes: ['Schema validation', 'Exception flags'] },
      { title: 'Data', nodes: ['PostgreSQL'] },
      { title: 'Runtime', nodes: ['Docker'] },
    ],
    tech: [
      { name: 'FastAPI', reason: 'A clear intake and orchestration boundary for the pipeline.' },
      { name: 'Python', reason: 'Field mapping and validation logic that is easy to test and extend.' },
      { name: 'Azure AI', reason: 'Managed document extraction instead of maintaining OCR from scratch.' },
      { name: 'Document Processing', reason: 'Explicit handling of layout, fields and extraction confidence.' },
    ],
    contribution: [
      'Built the FastAPI intake and processing flow for uploaded certificates.',
      'Integrated Azure AI extraction and mapped returned fields to the application schema.',
      'Added validation and exception flags so low-confidence data is reviewed, not stored blindly.',
      'Persisted validated records in PostgreSQL with a traceable processing path.',
    ],
    challenges: [
      {
        title: 'Documents vary',
        detail:
          'Layouts and field placement differ across issuers. Mapping and validation were made explicit so a new format fails visibly instead of corrupting a record.',
      },
      {
        title: 'Trusting extraction',
        detail:
          'Extraction is probabilistic. Schema validation and exception handling sit between the model output and the database.',
      },
    ],
    decisions: [
      {
        title: 'Validate before persist',
        detail:
          'Nothing reaches the database without passing schema checks, which keeps bad extractions out of downstream systems.',
      },
      {
        title: 'Flag, do not guess',
        detail:
          'Ambiguous fields are surfaced for review rather than silently resolved.',
      },
    ],
    outcomes: [
      'Certificate intake produces structured, schema-checked records.',
      'Low-confidence extractions are visible and reviewable.',
      'The processing path is traceable end to end.',
    ],
    learnings: [
      'Document AI is mostly an exercise in handling uncertainty well — the extraction is the easy part.',
    ],
    stack: ['FastAPI', 'Python', 'Azure AI', 'Document Processing'],
    links: [],
    visual: 'nism',
    note: 'Internal enterprise build — source and deployment details are not public.',
  },
];

export function getProject(id: string | null) {
  if (!id) return null;
  return projects.find((project) => project.id === id) ?? null;
}
