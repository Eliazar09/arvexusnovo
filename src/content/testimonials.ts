export type Testimonial = {
  id: string;
  quote: string;
  result: string;
  author: string;
  role: string;
  company: string;
  initials: string;
  color: string;
  rating: 5 | 4;
  service: string;
};

export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote: 'The site turned out even better than I imagined — and it was live in 4 days. Within two months, online bookings tripled. Design that convinces before you say a word.',
    result: '+3× bookings',
    author: 'Rafaela M.',
    role: 'Founder',
    company: 'Lumina Clinic',
    initials: 'RM',
    color: '#e63946',
    rating: 5,
    service: 'Websites',
  },
  {
    id: '2',
    quote: 'It was chaos on WhatsApp — clients left without replies, confirmations getting lost. Now everything flows automatically into the system. The team works stress-free and clients get confirmation in seconds.',
    result: '70% less manual work',
    author: 'Carlos F.',
    role: 'Managing Partner',
    company: 'Roraima Distributors',
    initials: 'CF',
    color: '#25d366',
    rating: 5,
    service: 'Automation',
  },
  {
    id: '3',
    quote: 'I thought I was just getting a website. I got a deal-closing machine. Within 3 weeks I had already recovered the investment from new contracts that came through the site.',
    result: 'ROI in 3 weeks',
    author: 'Marcos V.',
    role: 'CEO',
    company: 'Nova Era Construction',
    initials: 'MV',
    color: '#e63946',
    rating: 5,
    service: 'Websites',
  },
  {
    id: '4',
    quote: 'The store looks amazing and works perfectly on mobile. We are selling across multiple states — never imagined we could reach this far with our handcrafted pieces.',
    result: 'Sales across 3 states',
    author: 'Maria P.',
    role: 'Owner',
    company: 'Forest Artisan',
    initials: 'MP',
    color: '#f59e0b',
    rating: 5,
    service: 'E-commerce',
  },
  {
    id: '5',
    quote: 'My WhatsApp became a sales bot. It responds, qualifies the lead, and sends the payment link. I only step in to close deals that are already warmed up.',
    result: '4× more qualified leads',
    author: 'Tatiane A.',
    role: 'Manager',
    company: 'North Pharmacy Network',
    initials: 'TA',
    color: '#25d366',
    rating: 5,
    service: 'Automation',
  },
  {
    id: '6',
    quote: 'I needed a CRM integrated into my process. They delivered in 12 days, it runs without a hitch, and support resolved everything on the spot. I have never seen this kind of speed anywhere.',
    result: 'Delivered in 12 days',
    author: 'Bruno L.',
    role: 'Commercial Director',
    company: 'Panorama Real Estate',
    initials: 'BL',
    color: '#e63946',
    rating: 5,
    service: 'System',
  },
  {
    id: '7',
    quote: 'I was afraid of spending without results. I asked for a guarantee and they delivered. The moment I saw the design in the first revision, I knew it would work. Now my restaurant is packed every Friday.',
    result: 'Fully booked every Friday',
    author: 'João T.',
    role: 'Owner',
    company: 'Toka Restaurant',
    initials: 'JT',
    color: '#f59e0b',
    rating: 5,
    service: 'Websites',
  },
  {
    id: '8',
    quote: 'My vet clinic grew 60% in appointments after the new site. Google is showing us now, WhatsApp is flooded. I had no idea a website could change a business this much.',
    result: '+60% in appointments',
    author: 'Dr. Camila R.',
    role: 'Clinical Director',
    company: 'RR Veterinary Hospital',
    initials: 'CR',
    color: '#10b981',
    rating: 5,
    service: 'Websites',
  },
];
