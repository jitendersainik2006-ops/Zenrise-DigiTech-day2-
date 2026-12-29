export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  iconName:
    | 'globe'
    | 'search'
    | 'trendingUp'
    | 'target'
    | 'share2'
    | 'video'
    | 'bot'
    | 'magnet';
}

export interface WhyPillar {
  title: string;
  description: string;
  iconName: 'cpu' | 'layers' | 'compass' | 'sparkles' | 'barChart3';
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
}

export interface ShowcaseBlueprint {
  id: string;
  tabLabel: string;
  title: string;
  description: string;
  highlights: string[];
  mockupHeader: string;
  nodes: { label: string; status: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Our Process', href: '#process', id: 'process' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-design-dev',
    index: '01',
    title: 'Website Design & Development',
    category: 'Web Engineering',
    description:
      'High-speed, responsive websites and custom web applications engineered for clarity, conversion, and seamless user journeys.',
    iconName: 'globe',
  },
  {
    id: 'seo',
    index: '02',
    title: 'Search Engine Optimization (SEO)',
    category: 'Organic Growth',
    description:
      'Technical site architecture, semantic content strategy, and search visibility systems built for sustainable organic discovery.',
    iconName: 'search',
  },
  {
    id: 'performance-marketing',
    index: '03',
    title: 'Performance Marketing',
    category: 'ROI & Acquisition',
    description:
      'Full-funnel campaign execution backed by clean attribution, rapid creative iteration, and measurable customer acquisition.',
    iconName: 'trendingUp',
  },
  {
    id: 'google-meta-ads',
    index: '04',
    title: 'Google Ads & Meta Ads',
    category: 'Paid Media',
    description:
      'Precision-targeted search, display, and social ad systems engineered to capture high-intent demand and scale qualified pipeline.',
    iconName: 'target',
  },
  {
    id: 'social-media-marketing',
    index: '05',
    title: 'Social Media Marketing',
    category: 'Brand Presence',
    description:
      'Platform-native brand storytelling, consistent content calendars, and community engagement that turn attention into trust.',
    iconName: 'share2',
  },
  {
    id: 'video-content',
    index: '06',
    title: 'Video Marketing & Content Creation',
    category: 'Creative Studio',
    description:
      'Scroll-stopping short-form video, brand visuals, and persuasive messaging crafted for modern digital feeds.',
    iconName: 'video',
  },
  {
    id: 'ai-marketing-automation',
    index: '07',
    title: 'AI Marketing Automation',
    category: 'Intelligent Workflows',
    description:
      'Automated follow-up sequences, smart lead routing, and AI-assisted workflows that eliminate manual bottlenecks.',
    iconName: 'bot',
  },
  {
    id: 'lead-generation',
    index: '08',
    title: 'Lead Generation Systems',
    category: 'Pipeline Architecture',
    description:
      'End-to-end landing pages, capture funnels, and CRM-ready qualification flows designed to turn traffic into booked conversations.',
    iconName: 'magnet',
  },
];

export const WHY_PILLARS: WhyPillar[] = [
  {
    title: 'Innovation-Focused Solutions',
    description:
      'We combine modern web engineering, performance media, and AI automation into unified digital systems rather than disconnected tactics.',
    iconName: 'cpu',
  },
  {
    title: 'Modern Digital Experiences',
    description:
      'Every touchpoint is designed for speed, accessibility, and responsive clarity across desktop, tablet, and mobile screens.',
    iconName: 'layers',
  },
  {
    title: 'Business-Oriented Strategy',
    description:
      'Creative decisions are anchored in commercial objectives—pipeline quality, conversion friction removal, and long-term brand equity.',
    iconName: 'compass',
  },
  {
    title: 'Creative Execution',
    description:
      'Distinctive visual craft, sharp copywriting, and purposeful motion design that help your brand stand apart in crowded markets.',
    iconName: 'sparkles',
  },
  {
    title: 'Measurable Growth Focus',
    description:
      'Transparent tracking, structured experimentation, and continuous optimization guide every iteration after launch.',
    iconName: 'barChart3',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    summary:
      'Audit your current digital footprint, audience intent, competitive landscape, and core growth bottlenecks.',
  },
  {
    step: '02',
    title: 'Strategize',
    summary:
      'Define the channel mix, messaging hierarchy, technical architecture, and conversion roadmap.',
  },
  {
    step: '03',
    title: 'Design',
    summary:
      'Craft high-contrast interfaces, visual systems, and creative assets built for clarity and brand recall.',
  },
  {
    step: '04',
    title: 'Develop',
    summary:
      'Engineer fast, accessible web experiences, tracking pipelines, and AI-assisted automation workflows.',
  },
  {
    step: '05',
    title: 'Launch',
    summary:
      'Deploy with rigorous QA across devices, verified analytics events, and live campaign readiness.',
  },
  {
    step: '06',
    title: 'Optimize',
    summary:
      'Refine landing experiences, ad creatives, and conversion paths using real behavioral signals.',
  },
];

export const SHOWCASE_BLUEPRINTS: ShowcaseBlueprint[] = [
  {
    id: 'web-architecture',
    tabLabel: 'Web Architecture',
    title: 'Conversion-Ready Website & Landing Systems',
    description:
      'Interactive front-end architecture pairing crisp editorial hierarchy with fast load times and frictionless lead capture.',
    highlights: [
      'Responsive layouts engineered for mobile-first browsing',
      'Clear CTA hierarchy and semantic SEO structure',
      'Lightweight motion that guides attention without slowing the page',
    ],
    mockupHeader: 'BLUEPRINT // WEB EXPERIENCE',
    nodes: [
      { label: 'Semantic HTML & Core Web Vitals Architecture', status: 'Built-In' },
      { label: 'Interactive Hero & Service Discovery Flow', status: 'Active' },
      { label: 'Conversion-Focused Contact & Funnel Routing', status: 'Ready' },
    ],
  },
  {
    id: 'ai-automation',
    tabLabel: 'AI & Lead Automation',
    title: 'Automated Lead Capture & AI Follow-Up Engine',
    description:
      'Connect high-intent forms and ad traffic directly to intelligent qualification, instant notifications, and structured CRM handoff.',
    highlights: [
      'Instant inquiry capture with automated routing logic',
      'Consistent multi-step follow-up sequences',
      'Zero manual spreadsheet bottlenecks for your sales team',
    ],
    mockupHeader: 'BLUEPRINT // AI WORKFLOW',
    nodes: [
      { label: 'Multi-Channel Lead Capture Trigger', status: 'Connected' },
      { label: 'AI Qualification & Intent Tagging', status: 'Automated' },
      { label: 'Calendar & CRM Pipeline Handoff', status: 'Synced' },
    ],
  },
  {
    id: 'paid-growth',
    tabLabel: 'Paid & Organic Growth',
    title: 'Integrated SEO, Google Ads & Meta Ads System',
    description:
      'Align search intent, social creative, and dedicated landing pages into one cohesive acquisition system.',
    highlights: [
      'Unified messaging from ad click to landing page',
      'Video and static creative testing frameworks',
      'Clean event tracking for transparent optimization',
    ],
    mockupHeader: 'BLUEPRINT // GROWTH ENGINE',
    nodes: [
      { label: 'High-Intent Search & Social Targeting', status: 'Configured' },
      { label: 'Dedicated Message-Matched Landing Pages', status: 'Aligned' },
      { label: 'Continuous Creative & Bid Optimization', status: 'Iterative' },
    ],
  },
];
