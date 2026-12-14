export const site = {
  name: 'Constellion',
  legalName: 'Constellion Technologies Private Limited',
  tagline: 'Engineering the Future.',
  url: 'https://www.constellion.com',
  email: 'hello@constellion.com',
  careersEmail: 'careers@constellion.com',
  partnershipsEmail: 'partnerships@constellion.com',
  linkedin: 'https://www.linkedin.com/company/constellion-technologies',
  x: 'https://x.com/constellion',
}

export const navItems = [
  { label: 'Who We Are', href: '#about' },
  { label: 'What We Do', href: '#capabilities', mega: true },
  { label: 'Case Studies', href: '#work' },
  { label: 'Insights', href: '#insights' },
  { label: 'Careers', href: '#careers' },
]

export const verticals = [
  {
    id: 'software',
    icon: 'software',
    number: '01',
    name: 'Software Engineering',
    short: 'Product engineering, platform modernisation and mission-critical applications — built by teams who care about the craft.',
    capabilities: [
      'Product engineering',
      'Platform modernisation',
      'Web & mobile',
      'API & integration',
      'Quality engineering',
    ],
  },
  {
    id: 'ai',
    icon: 'ai',
    number: '02',
    name: 'Artificial Intelligence',
    short: 'Applied AI, generative systems and decision intelligence that move from promising pilot to production impact.',
    capabilities: [
      'Generative AI',
      'ML engineering',
      'Decision intelligence',
      'Computer vision',
      'AI governance',
    ],
  },
  {
    id: 'cloud',
    icon: 'cloud',
    number: '03',
    name: 'Cloud & Infrastructure',
    short: 'Cloud-native foundations, platform engineering and resilient operations designed for enterprise scale.',
    capabilities: [
      'Cloud migration',
      'Platform engineering',
      'SRE & DevOps',
      'FinOps',
      'Edge infrastructure',
    ],
  },
  {
    id: 'data',
    icon: 'data',
    number: '04',
    name: 'Data & Analytics',
    short: 'Modern data platforms, real-time pipelines and analytics that turn enterprise data into decisive advantage.',
    capabilities: [
      'Data platforms',
      'Real-time pipelines',
      'Analytics & BI',
      'Data governance',
      'MLOps',
    ],
  },
  {
    id: 'cyber',
    icon: 'cyber',
    number: '05',
    name: 'Cybersecurity & Trust',
    short: 'Security engineered into every layer — from architecture and identity to detection and response.',
    capabilities: [
      'Zero trust',
      'Cloud security',
      'Application security',
      'Managed detection',
      'Compliance',
    ],
  },
  {
    id: 'advanced-engineering',
    icon: 'engineering',
    number: '06',
    name: 'Advanced Engineering',
    short: 'Embedded systems, digital twins and simulation for the connected physical world and Industry 4.0.',
    capabilities: [
      'Embedded systems',
      'IoT platforms',
      'Digital twins',
      'Simulation',
      'Industry 4.0',
    ],
  },
  {
    id: 'platforms',
    icon: 'platforms',
    number: '07',
    name: 'Enterprise Platforms',
    short: 'Transform the core and reimagine the experience across ERP, CRM and enterprise service platforms.',
    capabilities: [
      'Enterprise platforms',
      'SAP & Salesforce',
      'ServiceNow',
      'Integration',
      'Managed services',
    ],
  },
  {
    id: 'automation',
    icon: 'automation',
    number: '08',
    name: 'Intelligent Automation',
    short: 'Automate the work, amplify the people and compound operational efficiency across the enterprise.',
    capabilities: [
      'Process mining',
      'Robotic automation',
      'Agentic workflows',
      'Orchestration',
      'Ops analytics',
    ],
  },
  {
    id: 'distribution',
    icon: 'distribution',
    number: '09',
    name: 'Technology Distribution',
    short: 'Bring world-class technology to new markets with distribution, enablement and partner ecosystems.',
    capabilities: [
      'Market entry',
      'Channel enablement',
      'Partner ecosystems',
      'Technical pre-sales',
      'Lifecycle support',
    ],
  },
]

export const industries = [
  {
    name: 'Manufacturing & Industrial',
    focus:
      'Digital manufacturing, industrial software, IIoT, automation, machine vision and predictive maintenance.',
  },
  {
    name: 'Banking & Financial Services',
    focus: 'Fintech platforms, secure applications, data intelligence, AI and resilient cloud.',
  },
  {
    name: 'Healthcare & Life Sciences',
    focus: 'Healthcare software, secure data, AI-enabled workflows and connected systems.',
  },
  {
    name: 'Retail & E-commerce',
    focus:
      'Commerce platforms, customer experience, analytics, integration and intelligent operations.',
  },
  {
    name: 'Construction & Real Estate',
    focus: 'Property technology, project platforms, digital workflows, IoT and data.',
  },
  {
    name: 'Logistics & Transportation',
    focus: 'Supply chain platforms, fleet technology, tracking, optimization and analytics.',
  },
  {
    name: 'Energy & Utilities',
    focus: 'Asset monitoring, connected infrastructure, data platforms and operational intelligence.',
  },
  {
    name: 'Travel & Hospitality',
    focus: 'Booking and customer platforms, operations technology, data and personalization.',
  },
  {
    name: 'Education',
    focus: 'Learning platforms, digital services, analytics and AI-enabled experiences.',
  },
  {
    name: 'Government & Public Services',
    focus: 'Digital public services, enterprise platforms, integration, security and data.',
  },
]

export const approach = [
  {
    number: '01',
    title: 'Discover',
    body: 'Align on ambition. We map the value at stake, audit the estate and define a measurable path forward.',
  },
  {
    number: '02',
    title: 'Architect',
    body: 'Design the target state. Reference architectures, experience blueprints and delivery plans built to scale.',
  },
  {
    number: '03',
    title: 'Build',
    body: 'Engineer in tight iterations. Cross-functional pods ship working software, models and systems — quality embedded.',
  },
  {
    number: '04',
    title: 'Scale',
    body: 'Operate and evolve. Managed services, observability and continuous improvement keep you ahead.',
  },
]

export const caseStudies = [
  {
    id: 'digital-twin',
    industry: 'Manufacturing',
    tags: ['Advanced Engineering', 'Digital Twin'],
    metric: '42%',
    metricLabel: 'faster commissioning',
    title: 'A digital twin that cut commissioning time by 42%',
    summary:
      'We built a real-time digital twin of a multi-line production facility, unifying OT and IT data so engineers could simulate changes before touching the plant.',
  },
  {
    id: 'data-platform',
    industry: 'Financial services',
    tags: ['Data & Analytics', 'Cloud'],
    metric: '4 hrs',
    metricLabel: 'reporting cycle, down from 14 days',
    title: 'From 14 days to 4 hours: a unified data platform',
    summary:
      'A governed lakehouse and near-real-time pipelines gave eleven business units one trusted view — and self-serve analytics for the first time.',
  },
  {
    id: 'ai-care',
    industry: 'Healthcare',
    tags: ['Artificial Intelligence', 'Experience'],
    metric: '65%',
    metricLabel: 'of routine queries resolved',
    title: 'An AI care assistant that gives clinicians time back',
    summary:
      'A secure assistant integrated with scheduling and knowledge systems now resolves routine patient queries, with human escalation and full audit trails.',
  },
]

export const insights = [
  {
    id: 'ai-operating-model',
    category: 'AI & Data',
    title: 'The enterprise AI operating model',
    excerpt:
      'Why the next wave of AI value depends less on models — and more on how work, data and accountability are designed.',
    date: '2026-11-18',
    dateLabel: '18 Nov 2026',
    readTime: '8 min read',
    author: 'Constellion Research',
    tone: 'violet',
  },
  {
    id: 'digital-twins',
    category: 'Advanced Engineering',
    title: 'Digital twins: from pilot to production',
    excerpt:
      'What separates industrial digital twin programmes that scale from those that stall after the demo.',
    date: '2026-10-29',
    dateLabel: '29 Oct 2026',
    readTime: '6 min read',
    author: 'Advanced Engineering Practice',
    tone: 'cyan',
  },
  {
    id: 'zero-trust',
    category: 'Cybersecurity',
    title: 'Zero trust for a multi-cloud estate',
    excerpt:
      'A practical reference architecture for identity-first security across hybrid and multi-cloud environments.',
    date: '2026-10-07',
    dateLabel: '07 Oct 2026',
    readTime: '7 min read',
    author: 'Cyber & Trust Practice',
    tone: 'amber',
  },
]

export const roles = [
  {
    title: 'Senior AI Engineer',
    location: 'Bengaluru · Hybrid',
    type: 'Full-time',
  },
  {
    title: 'Cloud Platform Architect',
    location: 'Remote · India',
    type: 'Full-time',
  },
  {
    title: 'Embedded Systems Engineer',
    location: 'Bengaluru · On-site',
    type: 'Full-time',
  },
  {
    title: 'Enterprise Account Lead',
    location: 'Mumbai · Hybrid',
    type: 'Full-time',
  },
]

export const faqs = [
  {
    q: 'What does Constellion Technologies do?',
    a: 'Constellion is an enterprise technology and advanced engineering company. Across nine business verticals — including software engineering, AI, cloud, data, cybersecurity, advanced engineering and technology distribution — we design, build and operate the systems enterprises run on.',
  },
  {
    q: 'How do engagements typically start?',
    a: 'Most engagements begin with a focused discovery: a short, structured assessment of your ambition, architecture and constraints. From there we agree a measurable scope and mobilise a small cross-functional pod, scaling as value is proven.',
  },
  {
    q: 'Do you support technology distribution and partnerships?',
    a: 'Yes. Our Technology Distribution vertical helps global technology companies enter and grow in new markets, with channel enablement, technical pre-sales and lifecycle support. We also partner with platforms and specialist firms on joint go-to-market programmes.',
  },
  {
    q: 'How do you approach security and compliance?',
    a: 'Security is designed in, not added later. We apply identity-first architecture, secure engineering practices and continuous assurance, with controls designed against recognised frameworks such as ISO 27001 and SOC 2. Data residency and regulatory requirements are addressed per engagement.',
  },
  {
    q: 'Can you work alongside our existing technology teams?',
    a: 'Absolutely. We work as an embedded extension of your teams, in co-delivery models that transfer knowledge as we build. Our goal is to leave your organisation more capable than we found it.',
  },
]
