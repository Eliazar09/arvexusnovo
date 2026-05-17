import type { Metadata } from 'next';
import { Fraunces, Manrope, JetBrains_Mono } from 'next/font/google';
import '@/styles/globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  axes: ['opsz', 'SOFT', 'WONK'],
  display: 'swap',
  preload: true,
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.arvexagency.online"),
  title: {
    default: "Websites, Automation & Web Systems | Arvex Agency",
    template: "%s | Arvex Agency",
  },
  description:
    "Professional websites, WhatsApp automation, and custom web systems — delivered to a premium standard anywhere in the US. Projects launched in days, not months.",
  keywords: [
    "website design",
    "WhatsApp automation",
    "web systems",
    "Miami",
    "United States",
    "tech agency",
    "professional websites",
    "web agency USA",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Arvex Agency — Websites, Systems & Automation",
    description:
      "Professional websites, WhatsApp automation, and web systems delivered anywhere in the US.",
    url: "https://www.arvexagency.online",
    siteName: "Arvex Agency",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.arvexagency.online/og",
        width: 1200,
        height: 630,
        alt: "Arvex Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arvex Agency — Websites & Automation",
    description:
      "Professional websites, WhatsApp automation, and web systems delivered anywhere in the US.",
    images: ["https://www.arvexagency.online/og"],
  },
};

const schemaOrg = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Arvex Agency',
  description: 'Technology & design boutique based in Miami, FL. Professional websites, WhatsApp automation, and custom web systems.',
  url: 'https://www.arvexagency.online',
  telephone: '+55-95-9-8107-5842',
  email: 'arvexagency@outlook.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Miami',
    addressRegion: 'FL',
    addressCountry: 'US',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
  ],
  priceRange: '$45–$127/mo',
  currenciesAccepted: 'USD',
  paymentAccepted: 'Credit Card, Bank Transfer, PayPal',
  areaServed: {
    '@type': 'Country',
    name: 'United States',
  },
  sameAs: [
    'https://instagram.com/arvexagency',
    'https://linkedin.com/company/arvexbr',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`dark ${fraunces.variable} ${manrope.variable} ${jetbrains.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-red focus:text-paper focus:text-sm"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
