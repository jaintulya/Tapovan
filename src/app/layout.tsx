import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Lora } from 'next/font/google';
import './globals.css';
import SiteShell from '@/components/SiteShell';
import {
  getComplianceDocuments,
  getDocumentHref,
  getSiteSettings,
} from '@/sanity/lib/data';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://tapovanvatsalyadham.com'),
  title: 'Tapovan Vatsalyadham School (English Medium) | Premier CBSE Boys Day School, Ahmedabad',
  description:
    'Tapovan Vatsalyadham School (English Medium) — Premier CBSE affiliated English medium Boys Day School (Affiliation #430592 • School Code: 11722) near Tapovan Circle, Ahmedabad, Gujarat. Fostering Bhakti, Maitri, Shuddhi & Shaurya. Managed by Jivan Jagruti Trust.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Tapovan Vatsalyadham School (English Medium)',
    title: 'Tapovan Vatsalyadham School | CBSE Boys Day School, Ahmedabad',
    description:
      'Admissions Open (Session 2027–28) for Std 1 to 12 (Commerce Stream). Recognized CBSE Boys Day School near Tapovan Circle, Ahmedabad.',
    images: [
      {
        url: '/assets/images/campus_aerial.jpg',
        width: 1600,
        height: 900,
        alt: 'Tapovan Vatsalyadham School Campus Aerial View, Ahmedabad',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tapovan Vatsalyadham School | CBSE Boys Day School, Ahmedabad',
    description:
      'Recognized CBSE English Medium Boys Day School near Tapovan Circle, Ahmedabad. Classes 1 to 12 (Commerce Stream).',
    images: ['/assets/images/campus_aerial.jpg'],
  },
};

export const revalidate = 60;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, docs] = await Promise.all([
    getSiteSettings(),
    getComplianceDocuments(),
  ]);

  const docLinks = {
    feeHref: getDocumentHref(docs, 'fee-structure', '/assets/docs/fee-structure-2025-26.pdf'),
    calendarHref: getDocumentHref(docs, 'academic-calendar', '/assets/docs/academic-calendar-2025-26.pdf'),
    holidayHref: getDocumentHref(docs, 'holiday-list', '/assets/docs/annual-holiday-list-2025-26.pdf'),
    docsCount: docs.length,
  };

  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${lora.variable}`}>
      <head>
        <link rel="dns-prefetch" href="https://sclcampus.com" />
        <link rel="preconnect" href="https://sclcampus.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://maps.google.com" />
      </head>
      <body className={`${plusJakartaSans.className} font-sans antialiased bg-[#fbfbf9] text-black w-full max-w-full overflow-x-hidden relative`}>
        <SiteShell settings={settings} docLinks={docLinks}>{children}</SiteShell>
      </body>
    </html>
  );
}
