export const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'completed', label: 'Completed' },
  { id: 'in-development', label: 'In Development' },
  { id: 'concept', label: 'Concept & Prototype' },
];

export const PROJECTS = [
  {
    id: 'civicai',
    slug: 'civicai',
    title: 'CivicAI',
    category: 'Civic Technology · AI & Full-Stack',
    filterGroup: 'completed',
    layoutTier: 'flagship',
    accent: 'violet',
    shortDescription:
      'An AI-powered citizen assistance platform helping users discover verified government examinations, welfare schemes, and scholarships through profile matching and a conversational career assistant.',
    overview:
      'CivicAI streamlines access to fragmented public opportunities by matching user eligibility profiles against verified government examinations, welfare schemes, and scholarships, paired with conversational career guidance and deadline awareness.',
    problem:
      'Students and citizens often miss relevant government examinations, scholarships, and welfare schemes because eligibility criteria and application deadlines are scattered across disconnected portals.',
    solution:
      'Built a centralized full-stack platform with user profile matching, personalized opportunity filtering, an AI career assistant for conversational guidance, and deadline alerts—backed by a Next.js/React frontend, Express REST API, MongoDB storage, and Supabase authentication.',
    features: [
      'User profile-based matching for tailored opportunity discovery',
      'Personalized recommendations across exams, welfare schemes, and scholarships',
      'Conversational AI assistant for career and application guidance',
      'Application deadline alerts and tracking',
      'Verified government opportunity catalog',
    ],
    personalContribution: [
      'Built end-to-end application logic and AI-driven profile-matching workflows as part of the TAKEOVER Hackathon 2026 Grand Finalist team.',
      'Integrated conversational AI guidance and deadline-awareness flows between the Next.js/React frontend and Node.js/Express backend.',
      'Worked across MongoDB data storage and Supabase authentication integration.',
    ],
    technologyStack: [
      'Next.js',
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Supabase Auth',
      'REST APIs',
    ],
    status: {
      label: 'Completed · Hosted (Hibernated)',
      tone: 'emerald',
      note: 'Deployed on Vercel; currently hibernated due to inactivity.',
    },
    hackathonInformation: {
      badge: 'Grand Finalist — TAKEOVER Hackathon 2026',
      event: 'TAKEOVER Hackathon 2026 · NIAT KKH Campus, Hyderabad',
    },
    githubUrl: 'https://github.com/SYashwanthSai07/Civic-Ai',
    liveUrl: 'https://civic-ai-gold.vercel.app',
    screenshots: [],
    architectureVisual: {
      type: 'civic-flow',
      caption: 'Interactive System Flow (Illustrative Diagram)',
      steps: [
        { label: 'User Profile', detail: 'Education, category, income & career preferences' },
        { label: 'Profile Matching', detail: 'Eligibility filtering against opportunity rules' },
        { label: 'AI Career Assistant', detail: 'Conversational guidance & query resolution' },
        { label: 'Government Opportunities', detail: 'Verified exams, welfare schemes & scholarships' },
        { label: 'Deadline Alerts', detail: 'Timely reminders before closing dates' },
      ],
    },
    keyHighlights: [
      'TAKEOVER Hackathon 2026 Grand Finalist',
      'Full-stack Next.js frontend + Express backend',
      'MongoDB data store with Supabase Auth',
    ],
  },
  {
    id: 'finsight-ai',
    slug: 'finsight-ai',
    title: 'FinSight AI',
    category: 'FinTech · Payment Intelligence',
    filterGroup: 'completed',
    layoutTier: 'major-wide',
    accent: 'cyan',
    shortDescription:
      'An AI-powered payment gateway evaluator and financial intelligence platform that independently verifies gateway statuses against orders, settlements, fees, and refunds.',
    overview:
      'FinSight AI enforces the core invariant that gateway status does not equal financial truth. It runs an 18-step deterministic audit across orders, payments, processing fees, refunds, and settlements, escalating only suspicious or ambiguous cases for AI-assisted investigation.',
    problem:
      'Payment gateways report transaction statuses that may diverge from actual bank settlements, fee deductions, partial refunds, or split settlements—creating silent reconciliation gaps.',
    solution:
      'Combines a deterministic financial evaluator with evidence tracing and interactive dashboards to detect discrepancies, verify fee equations, and protect against false success or false failure classifications.',
    features: [
      'Independent payment gateway status verification without mutating source records',
      'Order, payment, fee, refund, and settlement reconciliation pipeline',
      'Financial discrepancy detection and evidence traceability graph',
      'Interactive financial dashboards with Gateway Trust Rate metrics',
      'Deterministic-first audit with selective AI investigation escalation',
    ],
    personalContribution: [
      'Implemented and refined payment evaluator logic for edge-case financial scenarios.',
      'Handled partial refund evaluation and split settlement verification rules.',
      'Delivered evaluator logic fixes LOGIC-015 through LOGIC-021 to resolve edge-case reconciliation discrepancies.',
    ],
    technologyStack: [
      'React',
      'Node.js',
      'Python',
      'PostgreSQL',
      'REST APIs',
      'Docker',
    ],
    status: {
      label: 'Completed · Buildathon Project',
      tone: 'emerald',
      note: 'Built for the Razorpay AI Buildathon track.',
    },
    hackathonInformation: {
      badge: 'Razorpay AI Buildathon Track',
      event: 'Razorpay AI Buildathon — AI Finance Controller',
    },
    githubUrl: 'https://github.com/SYashwanthSai07/FinSight_AI',
    liveUrl: null,
    screenshots: [],
    architectureVisual: {
      type: 'finsight-pipeline',
      caption: 'Transaction Evaluation Pipeline (Illustrative Telemetry)',
      steps: [
        { label: 'Order', detail: 'Expected amount & currency' },
        { label: 'Payment', detail: 'Gateway capture status' },
        { label: 'Fees', detail: 'Fee equation validation' },
        { label: 'Refund', detail: 'Partial & full refund check' },
        { label: 'Settlement', detail: 'Split & bank UTR match' },
        { label: 'Reconciliation', detail: 'Verified financial verdict' },
      ],
      documentedTests: [
        '72 / 72 Node.js integration tests passing (documented repo suite)',
        '156 / 156 Python pytest suite passing (documented repo suite)',
        '24 / 24 Payment Gateway Evaluator suite passing',
        'Local synthetic scaling benchmark (scripts/run_scaling_benchmark.py): 63,329 tx/sec, 0.022 ms P95',
      ],
    },
    keyHighlights: [
      'Partial refund & split settlement logic (LOGIC-015 to LOGIC-021)',
      '18-step deterministic audit + AI escalation gate',
      'Documented Node.js & Python automated test suites',
    ],
  },
  {
    id: 'resq-ai',
    slug: 'resq-ai',
    title: 'ResQ-AI',
    category: 'Agentic AI · Disaster Intelligence',
    filterGroup: 'completed',
    layoutTier: 'major-compact',
    accent: 'violet',
    shortDescription:
      'An autonomous multi-agent disaster intelligence platform for real-time incident monitoring, predictive analytics, medical resource allocation, and emergency dispatch coordination.',
    overview:
      'ResQ-AI coordinates emergency intelligence using specialized AI agents, Retrieval-Augmented Generation (RAG) over disaster-response protocols, and role-based real-time dashboards for responders and agencies.',
    problem:
      'During emergencies, incident telemetry, resource availability, and field coordination are fragmented across agencies, delaying dispatch and medical allocation.',
    solution:
      'Structured a multi-agent coordination platform backed by real-time event streaming (Socket.IO), Firebase data synchronization, and RAG-assisted emergency guidance.',
    features: [
      'Specialized AI agents for multi-stage incident analysis',
      'Real-time incident monitoring and live status updates',
      'Predictive analytics and route optimization workflows',
      'Medical resource allocation and emergency dispatch support',
      'Role-based coordination dashboards with RAG knowledge retrieval',
    ],
    personalContribution: [
      'Served as Member 2 — Backend Developer for the platform.',
      'Designed and implemented REST APIs and authentication flows.',
      'Integrated Firebase Firestore, Firebase Authentication, and Firebase Storage.',
      'Implemented Socket.IO real-time communication and backend service integration.',
    ],
    technologyStack: [
      'Node.js',
      'Express.js',
      'Firebase Firestore',
      'Firebase Auth',
      'Firebase Storage',
      'Socket.IO',
      'RAG Workflows',
    ],
    status: {
      label: 'Completed · Team Build',
      tone: 'emerald',
      note: 'Backend architecture & real-time services implemented.',
    },
    hackathonInformation: null,
    githubUrl: null,
    liveUrl: null,
    screenshots: [],
    architectureVisual: {
      type: 'resq-network',
      caption: 'Conceptual Multi-Agent Network (Illustrative Architecture)',
      steps: [
        { label: 'Incident Monitoring', detail: 'Live telemetry & field reports' },
        { label: 'Specialized AI Agents', detail: 'Triage, routing & RAG retrieval' },
        { label: 'Decision / Coordination', detail: 'Socket.IO & Firebase state sync' },
        { label: 'Emergency Response', detail: 'Dispatch & medical allocation' },
      ],
    },
    keyHighlights: [
      'Member 2 — Backend Development role',
      'Socket.IO real-time event communication',
      'Firebase Firestore, Auth & Storage integration',
    ],
  },
  {
    id: 'smart-elderly-response',
    slug: 'smart-elderly-response',
    title: 'Smart Elderly Emergency Response',
    category: 'IoT Concept · Healthcare Safety',
    filterGroup: 'concept',
    layoutTier: 'secondary',
    accent: 'cyan',
    shortDescription:
      'A multi-sensor wearable and home-hub safety concept combining continuous vital telemetry, fall detection, and indoor/outdoor emergency escalation.',
    overview:
      'Designed to monitor elderly safety across both indoor home environments and outdoor locations, pairing conceptual wearable & ambient hardware sensors with a responsive React monitoring dashboard and grace-period escalation protocol.',
    problem:
      'Falls and sudden physiological distress among elderly individuals often go undetected when living alone or traveling outdoors, while false alarms overwhelm caregivers.',
    solution:
      'Outlined a dual-mode (Home + Outdoor) sensor-fusion concept with automated risk scoring, a grace-period countdown to filter false positives, and multi-responder alert escalation.',
    features: [
      'Continuous vital telemetry simulation (Heart Rate, SpO2, impact g-force)',
      'Motion and fall impact detection across indoor and outdoor modes',
      'GPS-based outdoor location monitoring and home hub coordination',
      'Grace-period verification countdown before emergency dispatch',
      'Automated risk assessment and responder audit log stream',
    ],
    personalContribution: [
      'Designed the end-to-end wearable + home-hub monitoring workflow and dual-mode escalation logic.',
      'Built the interactive React + Vite telemetry and scenario-simulation interface.',
      'Mapped hardware sensor concepts (ESP32, MPU6050, MAX30102, GPS, PIR, door & thermal sensors) into the monitoring dashboard.',
    ],
    technologyStack: [
      'React',
      'TypeScript (Repo)',
      'Vite',
      'CSS3',
      'Lucide React',
      'ESP32 (Concept)',
      'MPU6050 / MAX30102 (Concept)',
      'GPS / PIR Sensors (Concept)',
    ],
    status: {
      label: 'Concept / Prototype',
      tone: 'violet',
      note: 'Interactive software prototype & hardware architecture concept.',
    },
    hackathonInformation: null,
    githubUrl: 'https://github.com/SYashwanthSai07/-Smart-Elderly-Emergency-Response',
    liveUrl: null,
    screenshots: [],
    architectureVisual: {
      type: 'elderly-schematic',
      caption: 'Sensor-to-Response Schematic (Conceptual / Simulated Hardware)',
      steps: [
        { label: 'Wearable Sensors', detail: 'ESP32, MPU6050, MAX30102, GPS, PIR' },
        { label: 'Telemetry', detail: 'BPM, SpO2 & motion impact stream' },
        { label: 'Risk Assessment', detail: 'Multi-sensor anomaly scoring' },
        { label: 'Alert System', detail: 'Grace-period verification countdown' },
        { label: 'Emergency Response', detail: 'Family, neighbor & ambulance dispatch' },
      ],
    },
    keyHighlights: [
      'Dual-mode Home Hub + Outdoor GPS architecture',
      'Interactive React + Vite telemetry prototype',
      'Grace-period false-alarm prevention protocol',
    ],
  },
  {
    id: 'unipath',
    slug: 'unipath',
    title: 'UniPath',
    category: 'EdTech · Campus Opportunity Hub',
    filterGroup: 'in-development',
    layoutTier: 'secondary',
    accent: 'amber',
    shortDescription:
      'A unified student opportunity platform in active development to connect campus recruitment, jobs, competitions, eligibility checks, and placement workflows.',
    overview:
      'UniPath aims to consolidate fragmented campus placement drives, external jobs, and hackathons into one ecosystem serving students, recruiters, and placement officers.',
    problem:
      'Engineering students track placements, eligibility rules, resumes, and competitions across spreadsheets and scattered chat groups, while placement teams lack unified tracking.',
    solution:
      'Architected as a monorepo with React and Supabase, structuring role-specific workflows for students, recruiters, and placement officers.',
    features: [
      'Planned: Student profiles and resume management',
      'Planned: Job listings and competition discovery',
      'Planned: Automated eligibility checking and application tracking',
      'Planned: Recruiter and Placement Officer dashboards',
      'Planned: Interview scheduling and result workflows',
    ],
    personalContribution: [
      'Defined product architecture, database/migration plans, and monorepo foundation (`apps/web`, `apps/api`, `supabase`).',
      'Building out core React and Supabase workflows iteratively while keeping planned features distinct from completed modules.',
    ],
    technologyStack: [
      'React',
      'Supabase',
      'Monorepo (apps/web, apps/api)',
      'PostgreSQL Migrations',
    ],
    status: {
      label: 'In Development',
      tone: 'amber',
      note: 'Monorepo scaffold (`apps/web`, `apps/api`, `supabase`) & build specs exist; product modules are under active development.',
    },
    hackathonInformation: null,
    githubUrl: 'https://github.com/SYashwanthSai07/UniPath',
    liveUrl: null,
    screenshots: [],
    architectureVisual: {
      type: 'unipath-blueprint',
      caption: 'Product Blueprint (In Development)',
      steps: [
        { label: 'Monorepo Core (Exists)', detail: 'apps/web, apps/api & supabase migrations' },
        { label: 'Student Workspace (Planned)', detail: 'Profiles, eligibility & resume tracking' },
        { label: 'Recruiter & TPO Portals (Planned)', detail: 'Listings, interviews & result publishing' },
      ],
    },
    keyHighlights: [
      'Active development with monorepo structure',
      'React + Supabase planned full-stack architecture',
      'Designed for Indian engineering campuses first',
    ],
  },
  {
    id: 'justicemind',
    slug: 'justicemind',
    title: 'JusticeMind',
    category: 'LegalTech · AI Product Concept',
    filterGroup: 'concept',
    layoutTier: 'secondary',
    accent: 'violet',
    shortDescription:
      'An AI-powered legal intelligence and citizen assistance concept developed for Smart India Hackathon, focusing on accessible legal workflow guidance.',
    overview:
      'JusticeMind was conceptualized for Smart India Hackathon to help citizens understand legal procedures, organize case context, and navigate structured legal assistance workflows.',
    problem:
      'Legal terminology, procedural steps, and documentation requirements create steep barriers for everyday citizens seeking timely legal guidance.',
    solution:
      'Designed a structured AI-assisted legal workflow concept covering user intake, issue classification, procedural guidance, and document readiness.',
    features: [
      'Concept: Guided legal query intake and issue structuring',
      'Concept: Plain-language procedural workflow explanations',
      'Concept: End-to-end solution architecture and hackathon pitch deck',
    ],
    personalContribution: [
      'Led product concept development and problem framing for Smart India Hackathon.',
      'Designed the system workflow and solution architecture plan.',
      'Prepared the pitch deck communicating technical feasibility and user flow.',
    ],
    technologyStack: [
      'Product Architecture',
      'System Workflow Design',
      'AI Legal Intelligence Concept',
      'Pitch Deck',
    ],
    status: {
      label: 'Concept / Design',
      tone: 'violet',
      note: 'Conceptual & architectural design work for Smart India Hackathon — not a shipped software build.',
    },
    hackathonInformation: {
      badge: 'Smart India Hackathon Concept',
      event: 'Smart India Hackathon — Product & Architecture Concept',
    },
    githubUrl: null,
    liveUrl: null,
    screenshots: [],
    architectureVisual: {
      type: 'justicemind-wireframe',
      caption: 'Conceptual Product Workflow (Design Only)',
      steps: [
        { label: 'Citizen Query Intake', detail: 'Structured problem & context capture' },
        { label: 'Legal Workflow Mapping', detail: 'Procedural path & plain-language steps' },
        { label: 'Document Readiness', detail: 'Checklist & guidance preparation' },
      ],
    },
    keyHighlights: [
      'Smart India Hackathon concept & pitch deck',
      'End-to-end system workflow planning',
      'Editorial legal-tech UX framing',
    ],
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((project) => project.slug === slug) || null;
}
