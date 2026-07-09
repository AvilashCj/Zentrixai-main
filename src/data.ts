import { Service, Stat, Step, Solution, CaseStudy, Testimonial, TechItem, FAQItem } from './types';

export const services: Service[] = [
  {
    id: 'ai-agents',
    title: 'AI Agents',
    description: 'Custom autonomous AI agents trained to handle complex business operations and decision-making pipelines.',
    details: [
      'Multi-agent systems coordination',
      'Autonomous research and summarization',
      'Task chain execution with guardrails',
      'Real-time data stream parsing'
    ],
    iconName: 'Cpu'
  },
  {
    id: 'ai-chatbots',
    title: 'AI Chatbots',
    description: 'Next-generation support bots powered by Large Language Models to converse naturally with your users.',
    details: [
      'Context-aware knowledge base retrieval (RAG)',
      'Multi-lingual conversation support',
      'Seamless human agent handoff',
      'Transactional capabilities via APIs'
    ],
    iconName: 'MessageSquareText'
  },
  {
    id: 'workflow-automation',
    title: 'Workflow Automation',
    description: 'Connect disjointed software tools and eliminate repetitive data entry tasks using cloud pipelines.',
    details: [
      'Custom n8n and Zapier deployments',
      'API design and webhooks integration',
      'Multi-step conditional logic pathways',
      'Legacy database connections'
    ],
    iconName: 'GitBranch'
  },
  {
    id: 'lead-generation',
    title: 'Lead Generation Automation',
    description: 'Intelligent AI-driven pipelines designed to identify, screen, and capture high-intent buyers around the clock.',
    details: [
      'Automated prospect scraping and scraping',
      'AI-based personalization for outreach',
      'Intent-scoring algorithms',
      'Instant lead synchronization to CRMs'
    ],
    iconName: 'UserCheck'
  },
  {
    id: 'crm-automation',
    title: 'CRM Automation',
    description: 'Automate your entire sales pipeline, scheduling, contact touchpoints, and follow-up sequences.',
    details: [
      'Deal stage automated progression',
      'Smart follow-up and appointment booking',
      'Customer interaction logging',
      'Dynamic email list segmentation'
    ],
    iconName: 'Layers'
  },
  {
    id: 'ai-consulting',
    title: 'AI Consulting',
    description: 'Comprehensive business audit to identify bottleneck areas ready for AI-fueled efficiency improvements.',
    details: [
      'AI readiness assessments',
      'Custom feasibility studies and ROI mapping',
      'Prompt engineering workshop trainings',
      'Ethics and security compliance advice'
    ],
    iconName: 'Lightbulb'
  }
];

export const stats: Stat[] = [
  {
    label: 'Automations Built',
    value: '100+',
    subtext: 'Robust integrations in production'
  },
  {
    label: 'Avg. Time Saved',
    value: '80%',
    subtext: 'Reduction in manual, repetitive labor'
  },
  {
    label: 'System Availability',
    value: '24/7',
    subtext: 'Continuous AI operations'
  },
  {
    label: 'Productivity Lift',
    value: '10x',
    subtext: 'Accelerated output with lean teams'
  }
];

export const steps: Step[] = [
  {
    number: '01',
    title: 'Discovery Call',
    description: 'We analyze your current operations, identify immediate bottlenecks, and define clear automation goals with direct ROI projection.',
    highlight: 'Identify High-Value Targets'
  },
  {
    number: '02',
    title: 'Strategy & AI Planning',
    description: 'Our system architects design custom agents and system diagrams mapping how data, AI, and APIs will integrate into your company.',
    highlight: 'Comprehensive Architectural Blueprint'
  },
  {
    number: '03',
    title: 'Development',
    description: 'We build your agents, write standard API adapters, configure vectors databases, and fine-tune guardrails under rigid security tests.',
    highlight: 'Secure, Scalable Builds'
  },
  {
    number: '04',
    title: 'Launch',
    description: 'Seamless deployment directly into your workspace. We conduct extensive dry runs and employee training to ensure perfect onboarding.',
    highlight: 'Zero Downtime Deployment'
  },
  {
    number: '05',
    title: 'Continuous Optimization',
    description: 'We monitor agent latency, analyze logs, retrain models with fresh user interactions, and expand system features as your business scales.',
    highlight: 'Ongoing Performance Gains'
  }
];

export const featuredSolutions: Solution[] = [
  {
    title: 'AI Sales Agent',
    description: 'Autonomous agent that monitors inbound inquiries, personalizes pitches, and nurtures leads down the sales funnel.',
    category: 'Sales',
    benefits: ['90% faster reply times', 'Higher conversions'],
    iconName: 'TrendingUp'
  },
  {
    title: 'AI Customer Support',
    description: 'RAG-driven chatbot capable of answering deep product queries, processing simple refunds, and logging tickets.',
    category: 'Operations',
    benefits: ['65% support ticket reduction', 'Instant resolution'],
    iconName: 'ShieldAlert'
  },
  {
    title: 'AI Appointment Booking',
    description: 'Calendar bot that converses across SMS, Web, or email to schedule meetings directly in your sales calendar.',
    category: 'Marketing',
    benefits: ['Fills calendar automatically', 'No double-booking'],
    iconName: 'Calendar'
  },
  {
    title: 'Email Automation',
    description: 'Intelligent incoming email router and responder that categorizes requests and draft high-quality replies.',
    category: 'Productivity',
    benefits: ['Saves 3 hours daily', 'Zero missed opportunities'],
    iconName: 'Mail'
  },
  {
    title: 'Lead Qualification',
    description: 'Scrapes LinkedIn and crunch web signals to evaluate inbound signups based on your exact Ideal Customer Profile (ICP).',
    category: 'Marketing',
    benefits: ['Sifts noise instantly', 'Accurate buyer signals'],
    iconName: 'Target'
  },
  {
    title: 'Content Generation',
    description: 'Workflow that translates single content ideas into full blog structures, LinkedIn posts, and email newsletters matching your brand.',
    category: 'Operations',
    benefits: ['Consistent publishing schedule', 'Unified brand voice'],
    iconName: 'PenTool'
  },
  {
    title: 'Invoice Processing',
    description: 'Extract line items, validate against receipts, flag errors, and send payment approval requests to stakeholders.',
    category: 'Finance',
    benefits: ['Prevents accounting errors', '99.9% accuracy rate'],
    iconName: 'Receipt'
  },
  {
    title: 'Document AI',
    description: 'Parses complex multi-page PDFs, contracts, and tenders to extract critical compliance dates, milestones, and deliverables.',
    category: 'Operations',
    benefits: ['Eliminates manual reading', 'Instant semantic summaries'],
    iconName: 'FileText'
  }
];

export const caseStudies: CaseStudy[] = [
  {
    title: 'Real Estate Automation Suite',
    metric: 'Saved 120 hrs',
    label: 'per month',
    description: 'Successfully deployed an autonomous appointment booker and automated follow-up agent across SMS and WhatsApp.',
    outcome: 'Eliminated manual coordination and boosted client bookings by 38% in the first quarter.',
    industry: 'Real Estate'
  },
  {
    title: 'Healthcare Patient Assistant',
    metric: '40% Faster',
    label: 'response times',
    description: 'Engineered a HIPAA-compliant medical chatbot capable of parsing standard symptoms and directing users to appropriate clinics.',
    outcome: 'Drastically lightened reception desk workloads and reduced call abandonment rate to under 2%.',
    industry: 'Healthcare'
  },
  {
    title: 'E-commerce AI Support Fleet',
    metric: '-65% Tickets',
    label: 'support reduction',
    description: 'Integrated a highly robust RAG chatbot connecting Shopify checkout, inventory APIs, and Zendesk ticket workflows.',
    outcome: 'Resolved over 12,000 queries autonomously while maintaining an outstanding 4.8/5 CSAT rating.',
    industry: 'E-Commerce'
  }
];

export const testimonials: Testimonial[] = [
  {
    name: 'Sarah Jenkins',
    role: 'VP of Customer Experience',
    company: 'ScribeFlow Inc.',
    content: 'Zentrix AI completely revolutionized our support desk. The AI support agent they built resolves more than 60% of tickets on the first touch with extreme accuracy. Highly recommended!',
    rating: 5,
    avatarFallback: 'SJ'
  },
  {
    name: 'Marcus Chen',
    role: 'Founder & CEO',
    company: 'HyperScale Real Estate',
    content: 'The appointment booking system saves my small team hundreds of back-and-forth emails. We went from manual bookings to a streamlined pipeline that works 24/7 in our sleep.',
    rating: 5,
    avatarFallback: 'MC'
  },
  {
    name: 'Eleanor Vance',
    role: 'Director of Operations',
    company: 'Veritas Health',
    content: 'We had strict requirements around security, privacy, and speed. Zentrix AI delivered a gorgeous Patient Assistant that met every compliance bar while dramatically lowering our response delays.',
    rating: 5,
    avatarFallback: 'EV'
  },
  {
    name: 'David Miller',
    role: 'Chief Revenue Officer',
    company: 'Logix Supply',
    content: 'Our sales team is only focused on warm prospects now, thanks to the lead scoring pipeline Zentrix built. Our meeting-to-close ratio increased by 42% in under 60 days.',
    rating: 5,
    avatarFallback: 'DM'
  }
];

export const technologies: TechItem[] = [
  { name: 'OpenAI', category: 'LLM & Foundation', iconName: 'BrainCircuit' },
  { name: 'Claude', category: 'LLM & Foundation', iconName: 'Sparkles' },
  { name: 'Gemini', category: 'LLM & Foundation', iconName: 'Cpu' },
  { name: 'n8n', category: 'Workflow & Integration', iconName: 'Workflow' },
  { name: 'Zapier', category: 'Workflow & Integration', iconName: 'Shuffle' },
  { name: 'Python', category: 'Programming', iconName: 'Terminal' },
  { name: 'Node.js', category: 'Programming', iconName: 'Code2' },
  { name: 'LangChain', category: 'AI Framework', iconName: 'Network' },
  { name: 'Pinecone', category: 'Vector Database', iconName: 'Database' },
  { name: 'Supabase', category: 'Database & Auth', iconName: 'CloudLightning' },
  { name: 'Docker', category: 'DevOps', iconName: 'Container' },
  { name: 'AWS', category: 'Infrastructure', iconName: 'Cloud' }
];

export const faqs: FAQItem[] = [
  {
    question: 'What industries does Zentrix AI serve?',
    answer: 'We serve high-growth companies across diverse sectors, including B2B SaaS, E-Commerce, Professional Services, Real Estate, and Healthcare. Any organization handling repetitive digital tasks can benefit from our custom AI Agent and workflow builds.'
  },
  {
    question: 'How long does a typical AI implementation take?',
    answer: 'Depending on complexity, standard integrations can go live in 2 to 4 weeks. Advanced custom autonomous agents with complex API pipelines and deep RAG implementations typically range from 4 to 8 weeks.'
  },
  {
    question: 'Can your AI systems integrate with our existing software tools?',
    answer: 'Absolutely. We specialize in custom integrations. We build connectors for popular CRMs (Salesforce, HubSpot), ERPs, communication apps (Slack, Microsoft Teams), support desks (Zendesk, Intercom), and arbitrary legacy databases via custom API routers.'
  },
  {
    question: 'How much does your automation service cost?',
    answer: 'Every business has unique needs, which is why we offer custom scopes. Our engagements are based on project complexity and the projected ROI we map out during our strategy phase. We provide transparent, flat-fee pricing for development and low-cost monthly optimization retainers.'
  },
  {
    question: 'Do you provide ongoing support after deployment?',
    answer: 'Yes, we provide extensive support. Through our optimization retainers, we monitor agent performance, handle software/API updates, retrain AI models with new interaction data, and adjust logic to ensure maximum efficiency.'
  },
  {
    question: 'How secure is our company and customer data?',
    answer: 'Security and data privacy are at the core of Zentrix AI. We implement rigid guardrails, encrypt data at rest and in transit, utilize strict role-based access, and design GDPR and HIPAA-compliant data pathways so your critical corporate knowledge never leaks or trains public models.'
  }
];
