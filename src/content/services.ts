export type Service = {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  summary: string;
  description: string;
  deliverables: string[];
  stack: string[];
  highlights: { icon: string; label: string }[];
  isCore: boolean;
  packages: Package[];
  faq: { q: string; a: string }[];
};

export type Package = {
  name: string;
  from: string;
  deadline: string;
  features: string[];
  highlighted?: boolean;
};

export const services: Service[] = [
  {
    slug: 'sites',
    number: '01',
    title: 'Websites',
    tagline: 'Any type of website, built from scratch with premium quality.',
    summary: 'From briefing to deployment: UX, design, code, and performance under one roof.',
    description:
      'We build any type of website — business sites, portfolios, landing pages, blogs, service pages. Every project starts from scratch, no templates. The result: a fast, beautiful site that truly represents your brand.',
    deliverables: [
      'Business website or landing page',
      'Custom design (no templates)',
      'Development in Next.js or WordPress',
      'Basic technical SEO included',
      'Responsive for mobile and desktop',
      'Delivered with training',
    ],
    stack: ['Next.js', 'WordPress', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    highlights: [
      { icon: 'Zap', label: 'Fast load times' },
      { icon: 'Search', label: 'SEO included' },
      { icon: 'Smartphone', label: 'Mobile-first' },
      { icon: 'Palette', label: 'Exclusive design' },
      { icon: 'Shield', label: 'Secure & stable' },
      { icon: 'RefreshCw', label: 'Post-launch support' },
    ],
    isCore: true,
    packages: [
      {
        name: 'Landing Page',
        from: '$275',
        deadline: '1–5 business days',
        features: [
          '1 full page',
          'Custom design',
          'Contact form',
          'Mobile responsive',
          'Deployment included',
        ],
      },
      {
        name: 'Full Website',
        from: '$640',
        deadline: '1–5 business days',
        features: [
          'Up to 6 pages',
          'Custom design',
          'Basic SEO',
          'Optional blog',
          'Content editing panel',
          '30-day support',
        ],
        highlighted: true,
      },
      {
        name: 'Custom Project',
        from: 'Custom quote',
        deadline: 'To be defined',
        features: [
          'Unlimited scope',
          'Custom integrations',
          'Optional e-commerce',
          'Extended support',
          'Guaranteed SLA',
        ],
      },
    ],
    faq: [
      { q: 'Do we get the source code?', a: 'Yes. All code is yours at the end of the project — no lock-in, no proprietary dependencies.' },
      { q: 'Can I update the site myself?', a: 'Yes. We set up a simple panel where you can edit text and images without needing a developer.' },
      { q: 'Will the site show up on Google?', a: 'Yes. Basic technical SEO is included in all plans — title tags, meta descriptions, sitemap, and optimized load speed.' },
      { q: "What's the difference between a Landing Page and a Full Website?", a: 'A Landing Page is a single-page conversion-focused site. A Full Website has multiple pages and a content management panel.' },
    ],
  },
  {
    slug: 'sistemas',
    number: '02',
    title: 'Web Systems',
    tagline: 'Booking systems, portals, and custom dashboards built for your business.',
    summary: 'Custom systems that solve real problems in your business.',
    description:
      'We develop custom web systems: online booking platforms, admin dashboards, client portals, product catalogs, and simple inventory management. If you have a manual process that should be digital, we build it for you.',
    deliverables: [
      'Online booking system',
      'Admin dashboard',
      'Client portal / authenticated area',
      'Data registration and management',
      'Reports and dashboards',
      'Documentation and training',
    ],
    stack: ['Next.js', 'Node.js', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    highlights: [
      { icon: 'Calendar', label: 'Online booking' },
      { icon: 'LayoutDashboard', label: 'Admin panel' },
      { icon: 'Users', label: 'Client portal' },
      { icon: 'Database', label: 'Database' },
      { icon: 'BarChart2', label: 'Reports' },
      { icon: 'Lock', label: 'Secure login' },
    ],
    isCore: true,
    packages: [
      {
        name: 'Starter',
        from: '$545',
        deadline: '1–15 days',
        features: [
          'Booking system',
          'Basic management panel',
          'Secure login & access',
          '30-day support',
        ],
      },
      {
        name: 'Complete',
        from: '$1,275',
        deadline: '1–30 days',
        features: [
          'Fully custom system',
          'Dashboard with reports',
          'Email/WhatsApp notifications',
          'Client portal',
          '60-day support',
        ],
        highlighted: true,
      },
      {
        name: 'Custom Build',
        from: 'Custom quote',
        deadline: 'To be defined',
        features: [
          'Custom scope',
          'External integrations',
          'Optional mobile app',
          'Guaranteed SLA',
        ],
      },
    ],
    faq: [
      { q: 'Does the system work on mobile?', a: 'Yes. All systems are responsive and work on any device.' },
      { q: 'Can my clients book on their own?', a: 'Yes. The booking system lets your clients choose a time, service, and pay online if needed.' },
      { q: 'What if I need a specific feature?', a: "We build custom. Tell us what you need and we'll put together a quote." },
    ],
  },
  {
    slug: 'automacao',
    number: '03',
    title: 'Automation',
    tagline: 'WhatsApp, workflows, and integrations that work for you around the clock.',
    summary: 'Automate customer support, notifications, and repetitive processes.',
    description:
      'We set up automations for your business: automatic WhatsApp responses, booking confirmations via message, automated notifications, integrations between systems, and workflows that eliminate manual tasks from your day-to-day.',
    deliverables: [
      'Automatic WhatsApp responses',
      'Booking confirmations and reminders',
      'WhatsApp and email notifications',
      'Platform integrations (n8n/Make)',
      'Auto-replies and simple chatbot',
      'Flow documentation',
    ],
    stack: ['n8n', 'Make', 'WhatsApp Business API', 'Zapier', 'Node.js'],
    highlights: [
      { icon: 'MessageSquare', label: 'WhatsApp Business' },
      { icon: 'Bell', label: 'Auto notifications' },
      { icon: 'GitBranch', label: 'n8n / Make flows' },
      { icon: 'Repeat', label: 'Zero manual work' },
      { icon: 'Clock', label: 'Runs 24/7' },
      { icon: 'Zap', label: 'Instant response' },
    ],
    isCore: true,
    packages: [
      {
        name: 'Basic',
        from: '$145',
        deadline: '1–3 days',
        features: [
          'Automatic WhatsApp message',
          'Booking confirmation',
          'Up to 2 flows',
          '30-day support',
        ],
      },
      {
        name: 'Complete',
        from: '$455',
        deadline: '1–8 days',
        features: [
          'WhatsApp chatbot',
          'Unlimited flows',
          'Integration with your system',
          'Automatic notifications',
          '60-day support',
        ],
        highlighted: true,
      },
      {
        name: 'Custom Build',
        from: 'Custom quote',
        deadline: 'To be defined',
        features: [
          'Full business automation',
          'Multiple integrations',
          'Integrated CRM',
          'Monthly maintenance',
        ],
      },
    ],
    faq: [
      { q: 'Do I need WhatsApp Business?', a: 'Yes. You need WhatsApp Business set up. We can help with the setup if needed.' },
      { q: 'Is the chatbot intelligent?', a: 'For simple responses and menus, yes. For advanced conversational AI, that is a separate project.' },
      { q: 'Does it work with my booking system?', a: 'Yes. It integrates with the system you already use or the system we build for you.' },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
