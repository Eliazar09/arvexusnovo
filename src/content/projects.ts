export type Project = {
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  year: string;
  cover: string;
  url: string;
  tags: string[];
  summary: string;
  result: string;
  aspectRatio: '16/10' | '4/5' | '1/1' | '3/2';
};

export type ProjectCategory = 'Sites';

export const projects: Project[] = [
  {
    slug: 'toka-restaurante',
    title: 'Toka Restaurant',
    client: 'Toka Restaurant',
    category: 'Sites',
    year: '2025',
    cover: '/projects/toka-restaurante.png',
    url: 'https://tokarestaurante.vercel.app/',
    tags: ['Next.js', 'Tailwind CSS', 'Animations'],
    summary: 'Business website for a restaurant with a digital menu and reservations.',
    result: 'Fully booked every Friday',
    aspectRatio: '16/10',
  },
  {
    slug: 'hospital-vet',
    title: 'Vet Hospital',
    client: 'Veterinary Hospital',
    category: 'Sites',
    year: '2025',
    cover: '/projects/hospital-vet.png',
    url: 'https://hospitalvet.vercel.app/',
    tags: ['Next.js', 'Tailwind CSS', 'SEO'],
    summary: 'Website for a veterinary clinic with online booking and service showcase.',
    result: '+60% in appointments',
    aspectRatio: '16/10',
  },
  {
    slug: 'nova-store',
    title: 'Nova Living',
    client: 'Nova Living',
    category: 'Sites',
    year: '2025',
    cover: '/projects/nova-store.png',
    url: 'https://novastore-br.vercel.app/',
    tags: ['Next.js', 'E-commerce', 'Tailwind CSS'],
    summary: 'Online store with product catalog and integrated checkout.',
    result: 'Sales across 3 states',
    aspectRatio: '16/10',
  },
  {
    slug: 'financa-br',
    title: 'Meridian',
    client: 'Meridian',
    category: 'Sites',
    year: '2025',
    cover: '/projects/financa-br.png',
    url: 'https://finan-a-br.vercel.app/',
    tags: ['Next.js', 'Tailwind CSS', 'Dashboard'],
    summary: 'Financial platform with dashboard and personal finance management.',
    result: 'Delivered in 4 days',
    aspectRatio: '16/10',
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const projectCategories = ['All', 'Sites'] as const;
