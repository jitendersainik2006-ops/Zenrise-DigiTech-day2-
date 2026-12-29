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
  iconName: 'cpu' | 'sparkles' | 'barChart3' | 'target' | 'layers' | 'trendingUp';
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
}

export interface ShowcaseConcept {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  mockupHeader: string;
  nodes: { label: string; status: string }[];
}

export const COMPANY_INFO = {
  name: 'Zenrise DigiTech Pvt. Ltd.',
  shortName: 'Zenrise DigiTech',
  officialWebsite: 'https://zenrisedigitech.com/',
  aboutUsWebsite: 'https://jitendersainik2006-ops.github.io/Zenrise-DigiTech/',
  headquarters: 'Bangalore, Karnataka, India',
  primaryEmail: 'Info@ZenriseDigitech.com',
  secondaryEmail: 'prashanthb@zenrisedigitech.com',
  phone1Display: '+91 8431241600',
  phone1Href: 'tel:+918431241600',
  phone2Display: '+91 7981496591',
  phone2Href: 'tel:+917981496591',
  whatsapp1Href: 'https://wa.me/918431241600',
  whatsapp2Href: 'https://wa.me/917981496591',
  footerDescription:
    'Combining technology, creativity, and data-driven marketing to turn digital ambitions into measurable growth.',
  copyright: '© 2026 Zenrise DigiTech Pvt. Ltd. All rights reserved.',
} as const;

export const ABOUT_EXTERNAL_LINKS = [
  { label: 'Who We Are', href: 'https://jitendersainik2006-ops.github.io/Zenrise-DigiTech/#who-we-are' },
  { label: 'Vision & Mission', href: 'https://jitendersainik2006-ops.github.io/Zenrise-DigiTech/#vision-mission' },
  { label: 'Values', href: 'https://jitendersainik2006-ops.github.io/Zenrise-DigiTech/#values' },
  { label: 'Journey', href: 'https://jitendersainik2006-ops.github.io/Zenrise-DigiTech/#journey' },
];

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Our Process', href: '#process', id: 'process' },
  { label: 'Showcase', href: '#showcase', id: 'showcase' },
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
    id: 'video-production',
    index: '06',
    title: 'Video Production & Content Creation',
    category: 'Creative Studio',
    description:
      'Scroll-stopping video production, brand visuals, and persuasive messaging crafted for modern digital feeds.',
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
    title: 'Lead Generation',
    category: 'Pipeline Architecture',
    description:
      'End-to-end landing pages, capture funnels, and CRM-ready qualification flows designed to turn traffic into booked conversations.',
    iconName: 'magnet',
  },
];

export const WHY_PILLARS: WhyPillar[] = [
  {
    title: 'Technology-Led Execution',
    description:
      'Modern web engineering, clean analytics instrumentation, and AI-powered automation form the backbone of every engagement.',
    iconName: 'cpu',
  },
  {
    title: 'Creative Thinking',
    description:
      'Distinctive visual craft, sharp copywriting, and purposeful motion design that help your brand stand apart in crowded markets.',
    iconName: 'sparkles',
  },
  {
    title: 'Data-Driven Decisions',
    description:
      'Every creative test, landing page iteration, and media allocation is guided by real user behavior and attribution signals.',
    iconName: 'barChart3',
  },
  {
    title: 'Performance-Focused Strategies',
    description:
      'Campaigns and digital touchpoints are structured around conversion clarity, qualified pipeline, and sustainable ROI.',
    iconName: 'target',
  },
  {
    title: 'Integrated Digital Solutions',
    description:
      'Websites, SEO, paid media, video content, and lead automation work together as one connected system.',
    iconName: 'layers',
  },
  {
    title: 'Business Growth Orientation',
    description:
      'Design and marketing choices are anchored directly to commercial objectives and long-term brand equity.',
    iconName: 'trendingUp',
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
      'Define the channel mix, messaging hierarchy, technical architecture, and measurable conversion roadmap.',
  },
  {
    step: '03',
    title: 'Create',
    summary:
      'Craft high-contrast interfaces, visual systems, video assets, and persuasive campaign messaging.',
  },
  {
    step: '04',
    title: 'Execute',
    summary:
      'Engineer fast, accessible web experiences, launch paid/organic campaigns, and deploy AI automation workflows.',
  },
  {
    step: '05',
    title: 'Optimize',
    summary:
      'Refine landing experiences, ad creatives, and conversion paths using real behavioral and funnel signals.',
  },
  {
    step: '06',
    title: 'Grow',
    summary:
      'Scale winning channels, expand organic authority, and compound qualified pipeline over time.',
  },
];

export const SHOWCASE_CONCEPTS: ShowcaseConcept[] = [
  {
    id: 'web-architecture',
    tabLabel: 'Web Experience',
    badge: 'Concept Preview',
    title: 'Conversion-Ready Website & Landing Architecture',
    description:
      'Interactive front-end architecture pairing bold editorial hierarchy with fast load times, 3D depth, and frictionless lead capture.',
    highlights: [
      'Responsive layouts engineered for mobile-first browsing',
      'Clear CTA hierarchy and semantic SEO structure',
      'GPU-friendly motion that guides attention without slowing the page',
    ],
    mockupHeader: 'CONCEPT PREVIEW // WEB ARCHITECTURE',
    nodes: [
      { label: 'Semantic HTML & Core Web Vitals Architecture', status: 'Built-In' },
      { label: 'Interactive Hero & Service Discovery Flow', status: 'Active' },
      { label: 'Direct Conversion & WhatsApp/Email Routing', status: 'Ready' },
    ],
  },
  {
    id: 'ai-automation',
    tabLabel: 'AI & Lead Systems',
    badge: 'Creative Exploration',
    title: 'Automated Lead Capture & AI Follow-Up Engine',
    description:
      'Connect high-intent forms and ad traffic directly to intelligent qualification, instant notifications, and structured CRM handoff.',
    highlights: [
      'Instant inquiry capture with automated routing logic',
      'Consistent multi-step follow-up sequences',
      'Zero manual spreadsheet bottlenecks for your sales team',
    ],
    mockupHeader: 'CREATIVE EXPLORATION // AI WORKFLOW',
    nodes: [
      { label: 'Multi-Channel Lead Capture Trigger', status: 'Connected' },
      { label: 'AI Qualification & Intent Tagging', status: 'Automated' },
      { label: 'Calendar & CRM Pipeline Handoff', status: 'Synced' },
    ],
  },
  {
    id: 'paid-growth',
    tabLabel: 'Paid & Organic Growth',
    badge: 'Concept Preview',
    title: 'Integrated SEO, Google Ads & Meta Ads System',
    description:
      'Align search intent, social video creative, and dedicated landing pages into one cohesive acquisition system.',
    highlights: [
      'Unified messaging from ad click to landing page',
      'Video production and static creative testing frameworks',
      'Clean event tracking for transparent optimization',
    ],
    mockupHeader: 'CONCEPT PREVIEW // GROWTH ENGINE',
    nodes: [
      { label: 'High-Intent Search & Social Targeting', status: 'Configured' },
      { label: 'Dedicated Message-Matched Landing Pages', status: 'Aligned' },
      { label: 'Continuous Creative & Bid Optimization', status: 'Iterative' },
    ],
  },
];
