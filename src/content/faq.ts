export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faq: FaqItem[] = [
  {
    id: '1',
    question: 'How long does delivery take?',
    answer:
      'It depends on scope. Simple websites: 7–12 days. Complex sites with CMS: 18–28 days. Automations: 5–15 days. Full e-commerce: 25–40 days. Visual identity: 10–18 days. We give you an exact timeline after the briefing call.',
  },
  {
    id: '2',
    question: 'How does payment work?',
    answer:
      'We work with 50% upfront before we start and 50% on delivery. For projects above $1,800, we can split into up to 3 interest-free installments via bank transfer or card.',
  },
  {
    id: '3',
    question: 'Do I need to sign a contract?',
    answer:
      'Yes. Before any work begins, we sign a contract that specifies scope, timeline, payment terms, and deliverable ownership. It protects both sides.',
  },
  {
    id: '4',
    question: 'Do I own the source code?',
    answer:
      'Always. When the project is done, you receive the full repository on GitHub — no proprietary dependencies, no platform lock-in. The code is yours.',
  },
  {
    id: '5',
    question: 'Do you use AI in your projects?',
    answer:
      'We use AI as a productivity tool — for research, generating variations, and optimization. The design, strategy, and code are reviewed and built by humans. AI accelerates; it does not replace judgment.',
  },
  {
    id: '6',
    question: 'What about support after delivery?',
    answer:
      'All projects include technical support for 30 to 60 days after delivery, depending on the plan. Bugs and adjustments within the agreed scope are fixed at no extra cost.',
  },
  {
    id: '7',
    question: 'Do you work with clients outside the US?',
    answer:
      'Yes. Most of our projects are conducted 100% online. We serve clients across the US, Latin America, and internationally. We work in English, Spanish, and Portuguese.',
  },
  {
    id: '8',
    question: 'How much does a project cost?',
    answer:
      'Investment varies based on scope, complexity, and timeline. We discuss pricing on the briefing call — schedule one for free, no commitment required.',
  },
];
