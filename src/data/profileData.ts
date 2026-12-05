export type ExperienceCategory = 'ai-product' | 'client-strategy' | 'infrastructure';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  act: 'Act II: AI Product Leadership' | 'Act I: Enterprise Systems & Storage';
  category: ExperienceCategory;
  headlineMetric?: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SkillCluster {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI & Agentic Systems' | 'Product & UX Craft' | 'Enterprise Systems Foundations';
  items: { name: string; context: string; level: number }[];
}

export interface JourneyStop {
  city: string;
  years: string;
  role: string;
  milestone: string;
  coords: { x: number; y: number };
}

export interface PersonalPillar {
  id: string;
  label: string;
  title: string;
  summary: string;
  detail: string;
  tags: string[];
}

export const PROFILE = {
  name: 'Pranjal Agrawal',
  alternateName: 'Pronjal Aggarwal',
  title: 'AI Product Manager',
  subtitle: 'Digital Banking · Risk & Fraud AI · 15 Years in Tech',
  location: 'Gurgaon, India',
  email: 'inbox.pranjal@gmail.com',
  phone: '8378976455',
  targetRole:
    'Seeking a Product Manager position at HighRadius to leverage strategic planning and AI expertise in creating cutting-edge financial technology products.',
  summary:
    'Innovative AI Product Manager with 15 years of experience enhancing digital banking solutions and operational efficiency. Directed cross-functional teams to launch an AI-powered risk assessment tool, improving compliance and security, and deployed a successful machine learning fraud detection system.',
  education: {
    degree: 'Bachelor of Engineering',
    minor: 'Minor in Computer Science',
    institution: 'Rajiv Gandhi Technical University',
    location: 'Bhopal',
    year: '2008',
  },
  metrics: [
    { label: 'Total Experience', value: '15 Yrs', note: 'Systems to AI Product' },
    { label: 'User Stories / Qtr', value: '120+', note: 'Jira & Confluence @ BofA' },
    { label: 'Grooming Cycle Time', value: '-35%', note: 'Over 18 months' },
    { label: 'AI Pillars Shipped', value: 'Risk + Fraud', note: 'Enterprise Banking Scale' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'bofa',
    role: 'AI Product Manager',
    company: 'Bank of America',
    location: 'Gurgaon',
    period: 'June 2021 – Present',
    act: 'Act II: AI Product Leadership',
    category: 'ai-product',
    headlineMetric: '-35% Backlog Cycle Time · 120+ Stories/Qtr',
    summary:
      'Leading AI product strategy, roadmaps, responsible AI governance, and high-volume ML risk & fraud platforms across enterprise digital banking.',
    highlights: [
      'Directed cross-functional teams to launch an AI-powered risk assessment tool, advancing operational efficiency and supporting compliance initiatives at the enterprise level.',
      'Spearheaded the deployment of a machine learning fraud detection system, elevating transaction security standards and enabling scalable risk mitigation for high-volume banking operations.',
      'Formulated product roadmaps for next-generation digital banking tools by integrating stakeholder feedback, user research, and competitive landscape analysis, ensuring alignment with organizational objectives and regulatory requirements.',
      'Implemented data-driven feature prioritization frameworks in partnership with engineering and analytics teams, fostering efficient resource allocation and advancing rapid-cycle iteration for digital product enhancements.',
      'Aligned cross-functional expertise to embed responsible AI practices within product pipelines, addressing evolving regulatory and operational expectations for machine learning initiatives through clear procedural workflows and technical documentation.',
      'Developed over 120 user stories quarterly using Jira and Confluence to articulate business requirements for AI-driven product features, resulting in a 35% reduction in cycle time for backlog grooming and cross-team alignment over 18 months.',
    ],
    tags: ['AI Risk Assessment', 'ML Fraud Detection', 'Responsible AI', 'Product Roadmaps', 'Jira & Confluence', 'UX Research'],
  },
  {
    id: 'cadence',
    role: 'Senior Staff Engineer - IT',
    company: 'Cadence Design Systems',
    location: 'Noida',
    period: 'September 2016 – June 2021',
    act: 'Act I: Enterprise Systems & Storage',
    category: 'client-strategy',
    headlineMetric: 'Client Demos · HLD/LLD/SOW Ownership',
    summary:
      'Bridged technical architecture and client-facing product demos—authoring HLDs, LLDs, SOWs, and leading NetApp NAS/SAN deployments.',
    highlights: [
      'Deliver demos to prospective clients and engage in functional level discussions on product aspects, features and benefits.',
      'Responsible for providing support for operational works for NetApp NAS and SAN environment and escalated issues.',
      'Responsible for testing and implementing new tools deployments e.g. OCUM, Snap Manager Suite.',
      'Responsible for creating technical documents as HLD, LLD, SOW and presented and getting approved from clients.',
      'Perform all day to day storage related tasks like allocation, zoning, decommissioning, migration, firmware upgrades, DR drills, replication configuration, share creation etc.',
    ],
    tags: ['Client Demos', 'HLD / LLD / SOW', 'NetApp NAS & SAN', 'OCUM', 'Snap Manager Suite', 'DR Drills'],
  },
  {
    id: 'orange',
    role: 'Senior System Engineer',
    company: 'Orange Business Services',
    location: 'Gurgaon',
    period: 'December 2015 – August 2016',
    act: 'Act I: Enterprise Systems & Storage',
    category: 'infrastructure',
    headlineMetric: 'ONTAP 8 7-Mode → C-Mode Migrations',
    summary:
      'Designed client capacity management, multi-protocol data access (CIFS/NFS/FC/iSCSI), and disaster recovery solutions across enterprise datacenters.',
    highlights: [
      "Understanding the client's requirement, which involves the capacity management and designing & implementing data access (CIFS/NFS/FC/iSCSI) and DR solution.",
      'Responsible for installing, upgrading, configuring NetApp Storage in Datacenters on storage models as FAS6280 and FAS3270 with ONTAP 8 7 mode and C mode.',
      'Volume assignment for filers, Creation of new shares on NAS filers, Expansion of Volumes in NAS, Allocations – Add, Modify etc. quota management, Snap Mirror configuration and administration between primary source and DR.',
      'Migrating data from 7 mode to C mode in SAN and NAS environment as well as from heterogeneous storage environment.',
    ],
    tags: ['Capacity Management', 'NetApp FAS6280/3270', 'SnapMirror DR', 'CIFS/NFS/FC/iSCSI', '7-Mode to C-Mode'],
  },
  {
    id: 'vodafone',
    role: 'Assistant Manager',
    company: 'Vodafone Shared Services India',
    location: 'Pune',
    period: 'November 2013 – November 2015',
    act: 'Act I: Enterprise Systems & Storage',
    category: 'infrastructure',
    headlineMetric: 'Clustered NetApp Architecture & 7MTT',
    summary:
      'Managed clustered and non-clustered NetApp FAS 3000/6000 systems, vServer provisioning, network LIF/VLAN engineering, and 7MTT migrations.',
    highlights: [
      'Deploying, managing and maintaining new and existing Netapp filers (FAS 3000 and 6000 series) clustered and non-clustered systems.',
      'Creation of vServers & vServer root aggregates as per client requirement (Name, Protocol, Language, IP settings) & configured (NFS, CIFS, iSCSI and FCP/FCOE) protocols on cluster nodes.',
      'Worked on port dedication, interface configuration, VLAN Tagging, Net Interface LIF, Routing groups, Route configurations.',
      'Transition from 7-mode to cluster mode using 7-Mode Transition Tool for 7-Mode to C-mode Migrations which includes Planning, Prechecks, Patching Networks, Snap Creator volumes, cutover of SID’s etc.',
    ],
    tags: ['NetApp FAS 3000/6000', 'vServers', 'VLAN & LIF Routing', '7-Mode Transition Tool', 'FCP/FCoE'],
  },
  {
    id: 'wipro',
    role: 'Senior System Engineer',
    company: 'Wipro Technologies',
    location: 'Pune',
    period: 'March 2013 – November 2013',
    act: 'Act I: Enterprise Systems & Storage',
    category: 'infrastructure',
    headlineMetric: 'EMC VMAX / Clariion / VNX Administration',
    summary:
      'Administered mission-critical EMC SAN infrastructure, performance analysis, SAN zoning, and multi-tier storage provisioning.',
    highlights: [
      'Involved in day-to-day administration of SAN infrastructure VMAX/Clariion/VNX using SMC, Symcli, Navisphere and Unisphere Clariion, VNX – Create LUN, RAID Group, Meta LUN, register host, create Storage Group.',
      'Create RAID Groups, bind LUNs, create Storage Groups, Register Hosts and assign LUN’s to the hosts in Clariion environment.',
      'CLARIION Performance analysis by Navisphere analyzer and VMAX performance analysis through ECC Performance Manager.',
      'Created Aliases, Zones, Zone set using CMCNE.',
      'Creating Meta LUN and expand LUN in CLARIION CX3-40, CX3-80 using Navisphere.',
      'Configured CIFS shares on Celerra, VNX.',
    ],
    tags: ['EMC VMAX', 'Clariion & VNX', 'SymCLI / Unisphere', 'Performance Analysis', 'SAN Zoning'],
  },
  {
    id: 'hcl',
    role: 'Senior Analyst',
    company: 'HCL Technologies',
    location: 'Noida',
    period: 'August 2010 – March 2013',
    act: 'Act I: Enterprise Systems & Storage',
    category: 'infrastructure',
    headlineMetric: 'SLA Incident Resolution & Change Governance',
    summary:
      'Launched career in enterprise SAN operations—delivering strict SLA incident management, change control, and hardware/fabric troubleshooting.',
    highlights: [
      'Responsible for assigning space to servers as per the requests.',
      'Clariion, VNX – Create LUN, RAID Group, Meta LUN, register host, create Storage Group.',
      'Handling and troubleshooting all kind of hardware related issues on Clariion, VNX.',
      'Responsible for handling the Remedy tickets raised for incidents and requests and resolving them within the SLA period.',
      'Responsible for following proper change management procedure for any kind of changes required on any component.',
      'Responsible for working and handling SAN fabric environment, Adding servers from switches, zone management, switch firmware upgrades.',
    ],
    tags: ['SAN Fabric', 'Remedy SLA', 'Change Management', 'VNX / Clariion', 'Hardware Diagnostics'],
  },
];

export const SKILL_CLUSTERS: SkillCluster[] = [
  {
    id: 'ai-agentic',
    title: 'AI & Agentic Architecture',
    subtitle: 'Designing reliable, compliant, and autonomous intelligence workflows',
    category: 'AI & Agentic Systems',
    items: [
      { name: 'RAG (Retrieval-Augmented Generation)', context: 'Enterprise knowledge grounding & compliant AI Q&A flows', level: 92 },
      { name: 'Agentic AI & AI Agents', context: 'Multi-step reasoning, tool orchestration & guardrails', level: 90 },
      { name: 'Virtual Assistants', context: 'Conversational banking & operational efficiency assistants', level: 88 },
      { name: 'Responsible AI Governance', context: 'Regulatory workflows, auditability & ML pipeline controls', level: 95 },
    ],
  },
  {
    id: 'product-ux',
    title: 'Product Strategy & UX Craft',
    subtitle: 'Data-informed roadmaps from user discovery to sprint delivery',
    category: 'Product & UX Craft',
    items: [
      { name: 'Product Roadmap & Prioritization', context: 'Data-driven frameworks, 120+ user stories/qtr, -35% cycle time', level: 96 },
      { name: 'Quantitative & Qualitative UX Analysis', context: 'Hotjar behavior funnels, stakeholder synthesis & user research', level: 90 },
      { name: 'UI Prototyping in Figma', context: 'Rapid wireframing & interactive validation before eng build', level: 86 },
      { name: 'SQL & Market Research', context: 'Metric validation, cohort slicing & competitive landscape mapping', level: 88 },
    ],
  },
  {
    id: 'infra-dna',
    title: 'Systems & Enterprise DNA',
    subtitle: '10+ years of high-availability infrastructure intuition',
    category: 'Enterprise Systems Foundations',
    items: [
      { name: 'Solution Architecture (HLD / LLD / SOW)', context: 'Client approvals, functional demos & enterprise scoping', level: 94 },
      { name: 'Enterprise Storage & DR (NetApp / EMC)', context: 'ONTAP 7-mode/C-mode, SnapMirror, VMAX/VNX mission-critical ops', level: 92 },
      { name: 'Change & Compliance Rigor', context: 'SLA governance, DR drills & zero-downtime migrations', level: 95 },
    ],
  },
];

export const JOURNEY_STOPS: JourneyStop[] = [
  {
    city: 'Bhopal',
    years: '2004 – 2008',
    role: 'B.E. (Minor in CS) · RGTU',
    milestone: 'Built core computer science & systems engineering foundations.',
    coords: { x: 42, y: 54 },
  },
  {
    city: 'Noida',
    years: '2010 – 2013 & 2016 – 2021',
    role: 'HCL Technologies & Cadence Design Systems',
    milestone: 'Mastered enterprise SAN/NAS operations, HLD/LLD authoring, and client-facing technical demos.',
    coords: { x: 56, y: 26 },
  },
  {
    city: 'Pune',
    years: '2013 – 2015',
    role: 'Wipro & Vodafone Shared Services',
    milestone: 'Led large-scale VMAX/VNX administration and NetApp 7-mode to cluster-mode transitions.',
    coords: { x: 30, y: 74 },
  },
  {
    city: 'Gurgaon',
    years: '2015 – 2016 & 2021 – Present',
    role: 'Orange Business Services → Bank of America',
    milestone: 'Pivoted from datacenter architecture to launching enterprise AI Risk & ML Fraud products.',
    coords: { x: 46, y: 24 },
  },
];

export const PERSONAL_PILLARS: PersonalPillar[] = [
  {
    id: 'philosophy',
    label: '01 · Builder Ethos',
    title: 'From Metal to Models',
    summary: 'Why 10 years in enterprise storage makes me a sharper AI Product Manager.',
    detail:
      'When you have orchestrated zero-downtime datacenter migrations and disaster recovery drills, you never treat AI as magic—you design for latency, auditability, fallback states, and operational resilience from day one.',
    tags: ['First-Principles Thinking', 'Operational Resilience', 'Zero-Fluff Execution'],
  },
  {
    id: 'human-side',
    label: '02 · Personal Compass',
    title: 'Gurgaon Base, Cross-India Perspective',
    summary: 'Shaped by Bhopal, Noida, Pune, and Gurgaon across 15 years of collaboration.',
    detail:
      'Working across four major Indian tech hubs taught me to bridge perspectives—translating between compliance officers, data scientists, storage architects, and end users with clarity and empathy.',
    tags: ['Bhopal → Noida → Pune → Gurgaon', 'Cross-Cultural Teams', 'Mentorship'],
  },
  {
    id: 'craft',
    label: '03 · Curiosity & Craft',
    title: 'Prototyping the Agentic Future',
    summary: 'Hands-on exploration of RAG, AI Agents, Figma flows, and behavioral UX.',
    detail:
      'Outside sprint ceremonies, I stay hands-on—sketching product flows in Figma, studying Hotjar behavioral signals, querying datasets with SQL, and experimenting with RAG and Agentic AI patterns to keep product specs grounded in reality.',
    tags: ['Figma Sketching', 'RAG & Agentic Experiments', 'Continuous Learning'],
  },
  {
    id: 'mission',
    label: '04 · Next Chapter',
    title: 'FinTech & Autonomous Finance',
    summary: 'Bringing enterprise banking AI rigor to high-velocity FinTech platforms like HighRadius.',
    detail:
      'My focus is building financial products where AI directly eliminates manual friction—turning complex risk, treasury, and fraud signals into trustworthy, explainable decisions.',
    tags: ['HighRadius Vision', 'FinTech Innovation', 'Responsible AI'],
  },
];

export interface PrioritizationInitiative {
  id: string;
  name: string;
  domain: string;
  impact: number;
  compliance: number;
  effort: number;
  urgency: number;
  rationale: string;
}

export const INITIAL_INITIATIVES: PrioritizationInitiative[] = [
  {
    id: 'fraud-ml',
    name: 'Real-Time ML Fraud Scoring Engine',
    domain: 'Transaction Security',
    impact: 9,
    compliance: 9,
    effort: 6,
    urgency: 9,
    rationale: 'Elevates high-volume banking transaction security with scalable anomaly detection.',
  },
  {
    id: 'risk-ai',
    name: 'AI-Powered Enterprise Risk Assessment',
    domain: 'Compliance & Ops',
    impact: 9,
    compliance: 10,
    effort: 7,
    urgency: 8,
    rationale: 'Automates risk triage while strengthening regulatory auditability across teams.',
  },
  {
    id: 'rai-guardrails',
    name: 'Responsible AI Explainability Pipeline',
    domain: 'AI Governance',
    impact: 8,
    compliance: 10,
    effort: 4,
    urgency: 8,
    rationale: 'Embeds procedural workflows & model transparency required by banking regulators.',
  },
  {
    id: 'rag-copilot',
    name: 'Agentic Policy & Backlog Copilot (RAG)',
    domain: 'PM & Ops Velocity',
    impact: 8,
    compliance: 6,
    effort: 3,
    urgency: 7,
    rationale: 'Accelerates user story drafting & cross-team alignment—building on -35% cycle time gains.',
  },
];
